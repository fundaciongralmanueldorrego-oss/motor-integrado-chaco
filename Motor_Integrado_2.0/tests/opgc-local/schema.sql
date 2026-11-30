CREATE TABLE IF NOT EXISTS documents (
 id TEXT PRIMARY KEY, source_id TEXT NOT NULL, title TEXT NOT NULL, type TEXT NOT NULL,
 number TEXT NOT NULL DEFAULT '', jurisdiction TEXT NOT NULL DEFAULT 'provincial', province_id TEXT NOT NULL DEFAULT '22', municipality TEXT NOT NULL DEFAULT '',
 issuer TEXT NOT NULL DEFAULT '', date TEXT NOT NULL DEFAULT '', publication_date TEXT NOT NULL DEFAULT '', validity TEXT NOT NULL DEFAULT 'No determinada',
 summary TEXT NOT NULL DEFAULT '', categories TEXT NOT NULL DEFAULT '', url TEXT NOT NULL DEFAULT '', license TEXT NOT NULL DEFAULT '', fingerprint TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now'))
);
CREATE INDEX IF NOT EXISTS idx_docs_updated ON documents(updated_at,id);
CREATE INDEX IF NOT EXISTS idx_docs_source ON documents(source_id);
CREATE INDEX IF NOT EXISTS idx_docs_date ON documents(date);
CREATE VIRTUAL TABLE IF NOT EXISTS docs_fts USING fts5(title,number,summary,categories,issuer,content='documents',content_rowid='rowid',tokenize='unicode61 remove_diacritics 2');
CREATE TRIGGER IF NOT EXISTS docs_ai AFTER INSERT ON documents BEGIN
 INSERT INTO docs_fts(rowid,title,number,summary,categories,issuer) VALUES (new.rowid,new.title,new.number,new.summary,new.categories,new.issuer);
END;
CREATE TRIGGER IF NOT EXISTS docs_ad AFTER DELETE ON documents BEGIN
 INSERT INTO docs_fts(docs_fts,rowid,title,number,summary,categories,issuer) VALUES ('delete',old.rowid,old.title,old.number,old.summary,old.categories,old.issuer);
END;
CREATE TRIGGER IF NOT EXISTS docs_au AFTER UPDATE ON documents BEGIN
 INSERT INTO docs_fts(docs_fts,rowid,title,number,summary,categories,issuer) VALUES ('delete',old.rowid,old.title,old.number,old.summary,old.categories,old.issuer);
 INSERT INTO docs_fts(rowid,title,number,summary,categories,issuer) VALUES (new.rowid,new.title,new.number,new.summary,new.categories,new.issuer);
END;
CREATE TABLE IF NOT EXISTS import_runs (id TEXT PRIMARY KEY,source_id TEXT NOT NULL,finished_at TEXT NOT NULL,records INTEGER NOT NULL,status TEXT NOT NULL);
