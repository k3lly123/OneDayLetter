-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS letters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL,
  letter_text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  delivery_time TIMESTAMP WITH TIME ZONE NOT NULL,
  delivered BOOLEAN DEFAULT FALSE,
  is_shareable BOOLEAN DEFAULT FALSE,
  preview_hash TEXT UNIQUE DEFAULT md5(random()::text || clock_timestamp()::text)
);

CREATE INDEX idx_delivery_time ON letters(delivery_time);
CREATE INDEX idx_delivered ON letters(delivered);
