CREATE DATABASE IF NOT EXISTS taggbox;
USE taggbox;

CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  price DECIMAL(10, 2) DEFAULT 0,
  createdAt DATETIME(6) DEFAULT CURRENT_TIMESTAMP(6)
);

INSERT INTO items (title, description, category, price) VALUES
  ('Social Wall Widget', 'Embed live social feeds on your website', 'Widget', 49.99),
  ('UGC Gallery', 'Collect and display user-generated content', 'Gallery', 79.99),
  ('Hashtag Campaign', 'Track and moderate hashtag campaigns', 'Campaign', 99.99),
  ('Review Aggregator', 'Showcase customer reviews from multiple platforms', 'Reviews', 59.99),
  ('Event Feed', 'Real-time social feed for live events', 'Events', 129.99);
