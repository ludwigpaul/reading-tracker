-- Users table
CREATE TABLE users (
                       id SERIAL PRIMARY KEY,
                       username VARCHAR(50) UNIQUE NOT NULL,
                       email VARCHAR(100) UNIQUE NOT NULL,
                       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Books table
CREATE TABLE books (
                       id SERIAL PRIMARY KEY,
                       user_id INT REFERENCES users(id) ON DELETE CASCADE,
                       title VARCHAR(255) NOT NULL,
                       author VARCHAR(255) NOT NULL,
                       genre VARCHAR(100),
                       page_count INT,
                       date_started DATE,
                       date_finished DATE,
                       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Notes table
CREATE TABLE notes (
                       id SERIAL PRIMARY KEY,
                       book_id INT REFERENCES books(id) ON DELETE CASCADE,
                       content TEXT NOT NULL,
                       rating INT CHECK (rating >= 1 AND rating <= 5),
                       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tags for books
CREATE TABLE tags (
                      id SERIAL PRIMARY KEY,
                      name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE book_tags (
                           book_id INT REFERENCES books(id) ON DELETE CASCADE,
                           tag_id INT REFERENCES tags(id) ON DELETE CASCADE,
                           PRIMARY KEY (book_id, tag_id)
);