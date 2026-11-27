// Booking requests table (Cloudflare D1, binding "DB"). Created on first use.
export async function ensureLeads(db) {
  await db.prepare(`CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    name TEXT, phone TEXT, email TEXT, treatment TEXT, message TEXT,
    page TEXT,
    status TEXT NOT NULL DEFAULT 'new',
    note TEXT,
    updated_at TEXT
  )`).run();
}

export async function saveLead(db, lead) {
  await ensureLeads(db);
  await db.prepare('INSERT INTO leads (name, phone, email, treatment, message, page) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(...['name', 'phone', 'email', 'treatment', 'message', 'page'].map(k => (lead[k] == null ? null : String(lead[k]).slice(0, 2000))))
    .run();
}
