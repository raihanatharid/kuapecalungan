import Database from 'better-sqlite3';
import path from 'path';

let db: Database.Database | null = null;

export function getDatabase() {
  if (!db) {
    const dbPath = path.join(process.cwd(), 'kua.db');
    db = new Database(dbPath);
    
    // Initialize tables
    db.exec(`
      CREATE TABLE IF NOT EXISTS fiqh_topics (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        slug TEXT NOT NULL UNIQUE,
        description TEXT,
        icon TEXT,
        order_index INTEGER,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS fiqh_qa (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        topic_id INTEGER,
        question TEXT NOT NULL,
        answer TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (topic_id) REFERENCES fiqh_topics(id)
      );

      CREATE TABLE IF NOT EXISTS contact_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT,
        phone TEXT,
        message TEXT NOT NULL,
        status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);
  }
  
  return db;
}

export interface FiqhTopic {
  id: number;
  title: string;
  slug: string;
  description: string;
  icon: string;
  order_index: number;
  created_at: string;
}

export interface FiqhQA {
  id: number;
  topic_id: number;
  question: string;
  answer: string;
  created_at: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  message: string;
  status: string;
  created_at: string;
}

// Helper functions
export function getAllTopics(): FiqhTopic[] {
  const db = getDatabase();
  return db.prepare('SELECT * FROM fiqh_topics ORDER BY order_index ASC').all() as FiqhTopic[];
}

export function getTopicBySlug(slug: string): FiqhTopic | undefined {
  const db = getDatabase();
  return db.prepare('SELECT * FROM fiqh_topics WHERE slug = ?').get(slug) as FiqhTopic | undefined;
}

export function getQAByTopicId(topicId: number): FiqhQA[] {
  const db = getDatabase();
  return db.prepare('SELECT * FROM fiqh_qa WHERE topic_id = ? ORDER BY created_at DESC').all(topicId) as FiqhQA[];
}

export function createContactMessage(data: Omit<ContactMessage, 'id' | 'status' | 'created_at'>) {
  const db = getDatabase();
  const stmt = db.prepare('INSERT INTO contact_messages (name, email, phone, message) VALUES (?, ?, ?, ?)');
  return stmt.run(data.name, data.email, data.phone, data.message);
}
