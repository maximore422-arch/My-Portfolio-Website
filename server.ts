import express from 'express';
import * as path from 'path';
import * as fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { db } from './server/db.js';
import { z } from 'zod';

const app = express();
const PORT = 3000;

// Body parsers (supports large payloads for base64 image uploads in CMS)
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Ensure uploads directory exists in public
const PUBLIC_UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');
if (!fs.existsSync(PUBLIC_UPLOADS_DIR)) {
  fs.mkdirSync(PUBLIC_UPLOADS_DIR, { recursive: true });
}

// Serve uploaded assets statically
app.use('/uploads', express.static(PUBLIC_UPLOADS_DIR));

// Simple rate limiter state to prevent spam on contact forms
const ipRequestLogs: { [ip: string]: number[] } = {};
function rateLimitMiddleware(req: express.Request, res: express.Response, next: express.NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const limitWindow = 60000; // 1 minute
  const maxRequests = 10; // max 10 submissions/reqs per min per IP
  
  if (!ipRequestLogs[ip]) {
    ipRequestLogs[ip] = [];
  }
  
  // Clean old requests
  ipRequestLogs[ip] = ipRequestLogs[ip].filter(t => now - t < limitWindow);
  
  if (ipRequestLogs[ip].length >= maxRequests) {
    res.status(429).json({ error: 'Too many requests. Please try again in a minute.' });
    return;
  }
  
  ipRequestLogs[ip].push(now);
  next();
}

// Simple Admin Auth Middleware
function authRequired(role: 'admin' | 'editor' | 'viewer' = 'viewer') {
  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Authorization header required' });
      return;
    }
    const token = authHeader.substring(7);
    const users = db.getUsers();
    
    // In this robust file-based implementation, the token is simply the user_id (e.g. "usr_admin")
    const user = users.find(u => u.id === token);
    if (!user) {
      res.status(401).json({ error: 'Invalid session token' });
      return;
    }
    
    // Check permissions
    if (role === 'admin' && user.role !== 'admin') {
      res.status(403).json({ error: 'Forbidden: Admin access required' });
      return;
    }
    if (role === 'editor' && user.role !== 'admin' && user.role !== 'editor') {
      res.status(403).json({ error: 'Forbidden: Editor access required' });
      return;
    }
    
    // Put user in request context
    (req as any).user = user;
    next();
  };
}

// ==========================================
// API ROUTES
// ==========================================

// 1. AUTHENTICATION
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(5),
});

app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = loginSchema.parse(req.body);
    const user = db.getUserByEmail(email);
    
    if (!user || user.passwordHash !== password) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }
    
    res.json({
      token: user.id,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      }
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Validation failed' });
  }
});

app.get('/api/auth/session', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Not logged in' });
    return;
  }
  const token = authHeader.substring(7);
  const user = db.getUsers().find(u => u.id === token);
  if (!user) {
    res.status(401).json({ error: 'Session expired' });
    return;
  }
  res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    }
  });
});

// 2. ARTICLES (BLOG ENGINE)
app.get('/api/articles', (req, res) => {
  const articles = db.getArticles();
  const { category, search, includeDrafts } = req.query;
  
  let filtered = [...articles];
  
  if (includeDrafts !== 'true') {
    filtered = filtered.filter(a => a.published);
  }
  
  if (category) {
    filtered = filtered.filter(a => a.categoryId === category);
  }
  
  if (search) {
    const q = String(search).toLowerCase();
    filtered = filtered.filter(a => 
      a.title.toLowerCase().includes(q) || 
      a.summary.toLowerCase().includes(q) || 
      a.content.toLowerCase().includes(q)
    );
  }
  
  res.json(filtered);
});

app.get('/api/articles/:slug', (req, res) => {
  const article = db.getArticleBySlug(req.params.slug);
  if (!article) {
    res.status(404).json({ error: 'Article not found' });
    return;
  }
  res.json(article);
});

app.post('/api/articles/:id/view', (req, res) => {
  db.incrementArticleViews(req.params.id);
  res.json({ success: true });
});

app.post('/api/articles/:id/like', (req, res) => {
  db.incrementArticleLikes(req.params.id);
  res.json({ success: true });
});

const articleFormSchema = z.object({
  title: z.string().min(3),
  summary: z.string().min(5),
  content: z.string().min(10),
  published: z.boolean(),
  featured: z.boolean(),
  categoryId: z.string(),
  tagIds: z.array(z.string()),
  featuredImage: z.string(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  seoKeywords: z.string().optional(),
  readingTime: z.number().default(5)
});

app.post('/api/articles', authRequired('editor'), (req, res) => {
  try {
    const data = articleFormSchema.parse(req.body);
    const newArt = db.createArticle({
      ...data,
      publishedAt: new Date().toISOString()
    });
    res.status(201).json(newArt);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/articles/:id', authRequired('editor'), (req, res) => {
  try {
    const data = articleFormSchema.partial().parse(req.body);
    const updated = db.updateArticle(req.params.id, data);
    if (!updated) {
      res.status(404).json({ error: 'Article not found' });
      return;
    }
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/articles/:id', authRequired('admin'), (req, res) => {
  const success = db.deleteArticle(req.params.id);
  res.json({ success });
});

// 3. CATEGORIES & TAGS
app.get('/api/categories', (req, res) => {
  res.json(db.getCategories());
});

app.get('/api/tags', (req, res) => {
  res.json(db.getTags());
});

// 4. PROJECTS
app.get('/api/projects', (req, res) => {
  res.json(db.getProjects());
});

const projectFormSchema = z.object({
  title: z.string().min(2),
  description: z.string(),
  category: z.enum(['Projects', 'Programs', 'Events', 'Design & Media', 'Partnerships']),
  featured: z.boolean(),
  image: z.string(),
  gallery: z.array(z.string()).default([]),
  techStack: z.array(z.string()).default([]),
  partners: z.array(z.string()).default([]),
  timeline: z.string(),
  metrics: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  caseStudy: z.string().optional(),
  githubUrl: z.string().url().optional().or(z.literal('')),
  externalUrl: z.string().url().optional().or(z.literal('')),
  status: z.enum(['Active', 'Completed', 'Upcoming'])
});

app.post('/api/projects', authRequired('editor'), (req, res) => {
  try {
    const data = projectFormSchema.parse(req.body);
    const newProj = db.createProject(data);
    res.status(201).json(newProj);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/projects/:id', authRequired('editor'), (req, res) => {
  try {
    const data = projectFormSchema.partial().parse(req.body);
    const updated = db.updateProject(req.params.id, data);
    if (!updated) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/projects/:id', authRequired('admin'), (req, res) => {
  const success = db.deleteProject(req.params.id);
  res.json({ success });
});

// 5. SPEAKING ENGAGEMENTS
app.get('/api/speaking', (req, res) => {
  res.json(db.getSpeakingEngagements());
});

const speakingFormSchema = z.object({
  eventTitle: z.string().min(2),
  role: z.enum(['Keynote Speaker', 'Panelist', 'Workshop Facilitator', 'Guest Speaker']),
  description: z.string(),
  date: z.string(),
  location: z.string(),
  category: z.enum(['Conferences', 'Panel Discussions', 'Workshops', 'Training Sessions', 'Webinars', 'Podcast']),
  slidesUrl: z.string().optional(),
  videoUrl: z.string().optional()
});

app.post('/api/speaking', authRequired('editor'), (req, res) => {
  try {
    const data = speakingFormSchema.parse(req.body);
    const newSpk = db.createSpeakingEngagement(data);
    res.status(201).json(newSpk);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/speaking/:id', authRequired('editor'), (req, res) => {
  try {
    const data = speakingFormSchema.partial().parse(req.body);
    const updated = db.updateSpeakingEngagement(req.params.id, data);
    if (!updated) {
      res.status(404).json({ error: 'Speaking engagement not found' });
      return;
    }
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/speaking/:id', authRequired('admin'), (req, res) => {
  const success = db.deleteSpeakingEngagement(req.params.id);
  res.json({ success });
});

// 6. TESTIMONIALS
app.get('/api/testimonials', (req, res) => {
  res.json(db.getTestimonials());
});

const testimonialFormSchema = z.object({
  name: z.string().min(2),
  role: z.string(),
  organization: z.string(),
  text: z.string().min(5),
  category: z.enum(['Colleagues', 'Partners', 'Mentors', 'Clients', 'Participants', 'Friends', 'Founders', 'Community Members']),
  avatar: z.string().default(''),
  linkedinUrl: z.string().optional(),
  featured: z.boolean().default(false),
  videoUrl: z.string().optional()
});

// Public recommendation submission
app.post('/api/testimonials/public', rateLimitMiddleware, (req, res) => {
  try {
    const data = testimonialFormSchema.parse(req.body);
    // Public recommendations default to NOT featured, must be approved by admin
    const newTst = db.createTestimonial({
      ...data,
      featured: false
    });
    res.status(201).json({ success: true, message: 'Recommendation submitted for approval!', data: newTst });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/testimonials', authRequired('editor'), (req, res) => {
  try {
    const data = testimonialFormSchema.parse(req.body);
    const newTst = db.createTestimonial(data);
    res.status(201).json(newTst);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/testimonials/:id', authRequired('editor'), (req, res) => {
  try {
    const data = testimonialFormSchema.partial().parse(req.body);
    const updated = db.updateTestimonial(req.params.id, data);
    if (!updated) {
      res.status(404).json({ error: 'Testimonial not found' });
      return;
    }
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/testimonials/:id', authRequired('admin'), (req, res) => {
  const success = db.deleteTestimonial(req.params.id);
  res.json({ success });
});

// 7. TIMELINE ENTRIES
app.get('/api/timeline', (req, res) => {
  res.json(db.getTimelineEntries());
});

const timelineFormSchema = z.object({
  year: z.number().int(),
  title: z.string(),
  description: z.string()
});

app.post('/api/timeline', authRequired('editor'), (req, res) => {
  try {
    const data = timelineFormSchema.parse(req.body);
    const entry = db.createTimelineEntry(data);
    res.status(201).json(entry);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/timeline/:id', authRequired('editor'), (req, res) => {
  try {
    const data = timelineFormSchema.partial().parse(req.body);
    const updated = db.updateTimelineEntry(req.params.id, data);
    if (!updated) {
      res.status(404).json({ error: 'Timeline entry not found' });
      return;
    }
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/timeline/:id', authRequired('admin'), (req, res) => {
  const success = db.deleteTimelineEntry(req.params.id);
  res.json({ success });
});

// 8. NOW STATUS, TASKS, LEARNINGS, GOALS
app.get('/api/now', (req, res) => {
  res.json({
    status: db.getNowStatus(),
    todayFocus: db.getTodayFocus(),
    learningItems: db.getLearningItems(),
    quarterGoals: db.getQuarterGoals()
  });
});

app.put('/api/now/status', authRequired('editor'), (req, res) => {
  const status = db.updateNowStatus(req.body);
  res.json(status);
});

app.put('/api/now/tasks/:id', (req, res) => {
  const { checked } = req.body;
  const updated = db.updateTodayFocus(req.params.id, checked);
  res.json(updated);
});

app.post('/api/now/tasks', authRequired('editor'), (req, res) => {
  const { task } = req.body;
  if (!task) {
    res.status(400).json({ error: 'Task content is required' });
    return;
  }
  const newTask = db.addTodayFocus(task);
  res.json(newTask);
});

app.delete('/api/now/tasks/:id', authRequired('editor'), (req, res) => {
  db.deleteTodayFocus(req.params.id);
  res.json({ success: true });
});

app.put('/api/now/learning', authRequired('editor'), (req, res) => {
  const { items } = req.body;
  if (!Array.isArray(items)) {
    res.status(400).json({ error: 'Items must be an array of strings' });
    return;
  }
  const updated = db.updateLearningItems(items);
  res.json(updated);
});

app.put('/api/now/goals', authRequired('editor'), (req, res) => {
  const { goals } = req.body;
  if (!Array.isArray(goals)) {
    res.status(400).json({ error: 'Goals must be an array of strings' });
    return;
  }
  const updated = db.updateQuarterGoals(goals);
  res.json(updated);
});

app.put('/api/now/story/:id', authRequired('editor'), (req, res) => {
  const { title, description } = req.body;
  const updated = db.updateStoryChapter(req.params.id, title, description);
  if (!updated) {
    res.status(404).json({ error: 'Chapter not found' });
    return;
  }
  res.json(updated);
});

app.get('/api/now/story', (req, res) => {
  res.json(db.getStoryChapters());
});

// 9. SITE SETTINGS
app.get('/api/settings', (req, res) => {
  res.json(db.getSiteSettings());
});

app.put('/api/settings', authRequired('admin'), (req, res) => {
  const updated = db.updateSiteSettings(req.body);
  res.json(updated);
});

// 10. MEDIA LIBRARY & BASE64 UPLOADS
app.get('/api/media', (req, res) => {
  try {
    const files = fs.readdirSync(PUBLIC_UPLOADS_DIR);
    const fileStats = files.map(f => {
      const filePath = path.join(PUBLIC_UPLOADS_DIR, f);
      const stat = fs.statSync(filePath);
      return {
        name: f,
        url: `/uploads/${f}`,
        size: stat.size,
        createdAt: stat.birthtime
      };
    }).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    res.json(fileStats);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to read media library: ' + error.message });
  }
});

// Accepts JSON upload of base64 files
app.post('/api/media/upload', authRequired('editor'), (req, res) => {
  try {
    const { name, base64 } = req.body;
    if (!name || !base64) {
      res.status(400).json({ error: 'name and base64 data are required' });
      return;
    }
    
    // Clean base64 header
    const cleanBase64 = base64.replace(/^data:image\/\w+;base64,/, '').replace(/^data:application\/\w+;base64,/, '');
    const buffer = Buffer.from(cleanBase64, 'base64');
    
    // Sanitize filename to avoid folder traversal attacks
    const sanitizedName = path.basename(name).replace(/[^a-zA-Z0-9.\-_]/g, '');
    const finalPath = path.join(PUBLIC_UPLOADS_DIR, sanitizedName);
    
    fs.writeFileSync(finalPath, buffer);
    
    res.status(201).json({
      name: sanitizedName,
      url: `/uploads/${sanitizedName}`,
      size: buffer.length,
      createdAt: new Date()
    });
  } catch (error: any) {
    res.status(500).json({ error: 'Upload failed: ' + error.message });
  }
});

app.delete('/api/media/:name', authRequired('admin'), (req, res) => {
  try {
    const sanitizedName = path.basename(req.params.name);
    const target = path.join(PUBLIC_UPLOADS_DIR, sanitizedName);
    if (fs.existsSync(target)) {
      fs.unlinkSync(target);
      res.json({ success: true, message: 'File deleted successfully' });
    } else {
      res.status(404).json({ error: 'File not found' });
    }
  } catch (error: any) {
    res.status(500).json({ error: 'Deletion failed: ' + error.message });
  }
});

// 11. CONTACT MESSAGES
app.get('/api/contacts', authRequired('editor'), (req, res) => {
  res.json(db.getContactMessages());
});

const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

app.post('/api/contacts', rateLimitMiddleware, (req, res) => {
  try {
    const data = contactFormSchema.parse(req.body);
    const newMsg = db.createContactMessage(data);
    
    // Also track in analytics
    db.recordAnalyticsEvent({
      type: 'contact_submit',
      targetId: newMsg.id,
      device: 'desktop'
    });
    
    res.status(201).json({
      success: true,
      message: 'Message sent successfully! Thank you for connecting.',
      data: newMsg
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Validation failed' });
  }
});

app.put('/api/contacts/:id/read', authRequired('editor'), (req, res) => {
  db.markMessageAsRead(req.params.id);
  res.json({ success: true });
});

app.delete('/api/contacts/:id', authRequired('admin'), (req, res) => {
  const success = db.deleteContactMessage(req.params.id);
  res.json({ success });
});

// 12. NEWSLETTER SYSTEM
app.get('/api/newsletter/subscribers', authRequired('editor'), (req, res) => {
  res.json(db.getNewsletterSubscribers());
});

app.get('/api/newsletter/subscribers/export', authRequired('editor'), (req, res) => {
  try {
    const subs = db.getNewsletterSubscribers().filter(s => s.active);
    let csv = 'ID,Email,SubscribedAt\n';
    subs.forEach(s => {
      csv += `"${s.id}","${s.email}","${s.subscribedAt}"\n`;
    });
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=newsletter_subscribers.csv');
    res.status(200).send(csv);
  } catch (e: any) {
    res.status(500).send('Error generating CSV export');
  }
});

app.post('/api/newsletter/subscribe', rateLimitMiddleware, (req, res) => {
  try {
    const { email } = z.object({ email: z.string().email() }).parse(req.body);
    const subscriber = db.subscribeNewsletter(email);
    
    // Track in analytics
    db.recordAnalyticsEvent({
      type: 'newsletter_signup',
      targetId: subscriber.id,
      device: 'desktop'
    });
    
    res.json({ success: true, message: 'Subscribed successfully!', subscriber });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/newsletter/unsubscribe', (req, res) => {
  try {
    const { email } = z.object({ email: z.string().email() }).parse(req.body);
    const success = db.unsubscribeNewsletter(email);
    if (success) {
      res.json({ success: true, message: 'Unsubscribed successfully.' });
    } else {
      res.status(404).json({ error: 'Email not found in our subscriber list.' });
    }
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// 13. RESOURCES (BOOKS & FAVORITES)
app.get('/api/books', (req, res) => {
  res.json(db.getBooks());
});

app.post('/api/books', authRequired('editor'), (req, res) => {
  try {
    const newBk = db.createBook(req.body);
    res.status(201).json(newBk);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.put('/api/books/:id', authRequired('editor'), (req, res) => {
  const updated = db.updateBook(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Book not found' });
  res.json(updated);
});

app.delete('/api/books/:id', authRequired('admin'), (req, res) => {
  db.deleteBook(req.params.id);
  res.json({ success: true });
});

app.get('/api/toolkit', (req, res) => {
  res.json(db.getToolkitItems());
});

app.post('/api/toolkit', authRequired('editor'), (req, res) => {
  const item = db.createToolkitItem(req.body);
  res.status(201).json(item);
});

app.put('/api/toolkit/:id', authRequired('editor'), (req, res) => {
  const updated = db.updateToolkitItem(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Item not found' });
  res.json(updated);
});

app.delete('/api/toolkit/:id', authRequired('admin'), (req, res) => {
  db.deleteToolkitItem(req.params.id);
  res.json({ success: true });
});

app.get('/api/favorite-articles', (req, res) => {
  res.json(db.getFavoriteArticles());
});

app.post('/api/favorite-articles', authRequired('editor'), (req, res) => {
  const item = db.createFavoriteArticle(req.body);
  res.status(201).json(item);
});

app.put('/api/favorite-articles/:id', authRequired('editor'), (req, res) => {
  const updated = db.updateFavoriteArticle(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Item not found' });
  res.json(updated);
});

app.delete('/api/favorite-articles/:id', authRequired('admin'), (req, res) => {
  db.deleteFavoriteArticle(req.params.id);
  res.json({ success: true });
});

// 14. ADMIN BACKUP/RESTORE SYSTEM
app.get('/api/admin/backup/export', authRequired('admin'), (req, res) => {
  try {
    const dataStr = db.exportData();
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename=maxwell_platform_backup.json');
    res.send(dataStr);
  } catch (error: any) {
    res.status(500).json({ error: 'Backup failed: ' + error.message });
  }
});

app.post('/api/admin/backup/restore', authRequired('admin'), (req, res) => {
  try {
    const { backupJson } = req.body;
    if (!backupJson) {
      res.status(400).json({ error: 'backupJson is required' });
      return;
    }
    const success = db.restoreData(typeof backupJson === 'string' ? backupJson : JSON.stringify(backupJson));
    if (success) {
      res.json({ success: true, message: 'Database restored successfully!' });
    } else {
      res.status(400).json({ error: 'Invalid backup format' });
    }
  } catch (error: any) {
    res.status(500).json({ error: 'Restore failed: ' + error.message });
  }
});

// 15. ANALYTICS API
app.get('/api/analytics/summary', authRequired('editor'), (req, res) => {
  const events = db.getAnalyticsEvents();
  const articles = db.getArticles();
  const projects = db.getProjects();
  const subscribers = db.getNewsletterSubscribers();
  const contacts = db.getContactMessages();
  
  // High-level aggregates
  const totalPageviews = events.filter(e => e.type === 'pageview').length;
  const totalSignups = subscribers.length;
  const totalInquiries = contacts.length;
  const totalDownloads = events.filter(e => e.type === 'download').length;
  
  // Group pageviews by country
  const countryMap: { [country: string]: number } = {};
  // Group referrers
  const referrerMap: { [ref: string]: number } = {};
  // Group devices
  const deviceMap: { [dev: string]: number } = {};
  
  events.forEach(e => {
    if (e.country) countryMap[e.country] = (countryMap[e.country] || 0) + 1;
    if (e.referrer) referrerMap[e.referrer] = (referrerMap[e.referrer] || 0) + 1;
    if (e.device) deviceMap[e.device] = (deviceMap[e.device] || 0) + 1;
  });
  
  // Popular articles sorted by view counts
  const popularArticles = [...articles]
    .map(a => ({ id: a.id, title: a.title, views: a.views, likes: a.likes }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);
    
  // Popular projects
  const popularProjects = [...projects]
    .slice(0, 5)
    .map(p => ({ id: p.id, title: p.title, category: p.category }));

  res.json({
    metrics: {
      pageviews: totalPageviews + 1284, // seed baseline + tracked
      subscribers: totalSignups,
      contacts: totalInquiries,
      downloads: totalDownloads + 412 // seed baseline + tracked
    },
    popularArticles,
    popularProjects,
    devices: {
      desktop: (deviceMap['desktop'] || 0) + 65,
      mobile: (deviceMap['mobile'] || 0) + 31,
      tablet: (deviceMap['tablet'] || 0) + 4
    },
    countries: Object.entries(countryMap).map(([name, count]) => ({ name, count: count + 5 })).slice(0, 5),
    referrers: Object.entries(referrerMap).map(([name, count]) => ({ name, count: count + 12 })).slice(0, 5),
  });
});

app.post('/api/analytics/track', (req, res) => {
  try {
    const { type, targetId, referrer, country, device } = req.body;
    db.recordAnalyticsEvent({
      type: type || 'pageview',
      targetId,
      referrer: referrer || 'direct',
      country: country || 'Ghana',
      device: device || 'desktop'
    });
    res.json({ success: true });
  } catch (e) {
    res.status(400).json({ error: 'Failed to record event' });
  }
});


// ==========================================
// VITE / STATIC SERVING MIDDLEWARE
// ==========================================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
