-- Insert sample users
INSERT INTO users (username, email) VALUES
                                        ('john', 'john@example.com'),
                                        ('reader_jane', 'jane@example.com');

-- Insert sample books
INSERT INTO books (user_id, title, author, genre, page_count, date_started, date_finished)
VALUES
    (1, 'Atomic Habits', 'James Clear', 'Self-help', 320, '2025-01-10', '2025-02-02'),
    (1, 'The Pragmatic Programmer', 'Andrew Hunt & David Thomas', 'Programming', 352, '2025-03-01', NULL),
    (2, 'Dune', 'Frank Herbert', 'Science Fiction', 896, '2025-04-15', '2025-06-20'),
    (2, 'Educated', 'Tara Westover', 'Memoir', 352, '2025-07-01', NULL);

-- Insert sample notes
INSERT INTO notes (book_id, content, rating) VALUES
                                                 (1, 'Great insights on building habits incrementally.', 5),
                                                 (2, 'Loving the practical coding tips so far.', 4),
                                                 (3, 'Epic world-building and political intrigue.', 5),
                                                 (4, 'Inspiring story, still reading.', 4);

-- Insert sample tags
INSERT INTO tags (name) VALUES
                            ('Productivity'),
                            ('Programming'),
                            ('Sci-Fi'),
                            ('Memoir');

-- Link tags to books
INSERT INTO book_tags (book_id, tag_id) VALUES
                                            (1, 1), -- Atomic Habits → Productivity
                                            (2, 2), -- Pragmatic Programmer → Programming
                                            (3, 3), -- Dune → Sci-Fi
                                            (4, 4); -- Educated → Memoir
