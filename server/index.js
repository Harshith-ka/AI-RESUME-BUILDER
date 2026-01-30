import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database('resume_builder.db');

// Initialize Schema
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    is_guest BOOLEAN DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS resumes (
    id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    content TEXT,
    thumbnail TEXT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

// Ensure Guest User Exists
const guest = db.prepare('SELECT * FROM users WHERE name = ? AND is_guest = 1').get('Guest');
if (!guest) {
    db.prepare('INSERT INTO users (name, is_guest) VALUES (?, ?)').run('Guest', 1);
    console.log('Guest user initialized in SQLite');
}

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Core Logging
const log = (msg) => console.log(`[${new Date().toISOString()}] ${msg}`);

// API Routes

// Guest User Login/Init
app.get('/api/users/guest', (req, res) => {
    log('Fetching guest user');
    try {
        const user = db.prepare('SELECT * FROM users WHERE name = ? AND is_guest = 1').get('Guest');
        if (!user) return res.status(404).json({ error: 'Guest user not found' });
        res.json(user);
    } catch (err) {
        log(`Error fetching guest user: ${err.message}`);
        res.status(500).json({ error: 'Failed to fetch guest user' });
    }
});

// Update user profile
app.put('/api/users/:id', (req, res) => {
    const { id } = req.params;
    const { name } = req.body;
    log(`Updating user ${id} profile`);
    try {
        const info = db.prepare('UPDATE users SET name = ? WHERE id = ?').run(name, id);
        if (info.changes > 0) res.json({ success: true });
        else res.status(404).json({ error: 'User not found' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get all resumes for a user
app.get('/api/resumes', (req, res) => {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ error: 'userId is required' });

    log(`Fetching resumes for user: ${userId}`);
    try {
        const resumes = db.prepare('SELECT * FROM resumes WHERE user_id = ? ORDER BY updated_at DESC').all(userId);
        res.json(resumes.map(r => ({
            ...r,
            content: JSON.parse(r.content || '{}')
        })));
    } catch (err) {
        log(`Error fetching resumes: ${err.message}`);
        res.status(500).json({ error: 'Failed to fetch resumes' });
    }
});

// Get single resume
app.get('/api/resumes/:id', (req, res) => {
    log(`Fetching resume: ${req.params.id}`);
    try {
        const resume = db.prepare('SELECT * FROM resumes WHERE id = ?').get(req.params.id);
        if (!resume) return res.status(404).json({ error: 'Resume not found' });

        res.json({
            ...resume,
            content: typeof resume.content === 'string' ? JSON.parse(resume.content) : resume.content
        });
    } catch (err) {
        log(`Error fetching resume ${req.params.id}: ${err.message}`);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Create new resume
app.post('/api/resumes', (req, res) => {
    const { userId, title, content } = req.body;
    const id = uuidv4();
    log(`Creating resume ${id} for user ${userId}`);
    try {
        db.prepare('INSERT INTO resumes (id, user_id, title, content) VALUES (?, ?, ?, ?)').run(
            id, userId, title, JSON.stringify(content || {})
        );
        res.status(201).json({ id, title, content });
    } catch (err) {
        log(`Error creating resume: ${err.message}`);
        res.status(500).json({ error: 'Failed to create resume' });
    }
});

// Update resume
app.put('/api/resumes/:id', (req, res) => {
    const { id } = req.params;
    const { title, content, thumbnail } = req.body;
    log(`Updating resume: ${id}`);
    try {
        const updateTime = new Date().toISOString();
        db.prepare(`
      UPDATE resumes 
      SET title = COALESCE(?, title), 
          content = COALESCE(?, content), 
          thumbnail = COALESCE(?, thumbnail),
          updated_at = ?
      WHERE id = ?
    `).run(title, content ? JSON.stringify(content) : null, thumbnail, updateTime, id);
        res.json({ success: true, updatedAt: updateTime });
    } catch (err) {
        log(`Error updating resume ${id}: ${err.message}`);
        res.status(500).json({ error: 'Failed' });
    }
});

// Delete resume
app.delete('/api/resumes/:id', (req, res) => {
    log(`Deleting resume: ${req.params.id}`);
    try {
        db.prepare('DELETE FROM resumes WHERE id = ?').run(req.params.id);
        res.json({ success: true });
    } catch (err) {
        log(`Error deleting resume: ${err.message}`);
        res.status(500).json({ error: 'Failed' });
    }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    log(`Server running on http://localhost:${PORT}`);
});
