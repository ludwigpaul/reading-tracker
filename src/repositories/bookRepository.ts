import { pool } from '../../config/db';

export const getAllBooks = async () => {
    const result = await pool.query('SELECT t.* FROM public.books t ORDER BY t.created_at DESC');
    return result.rows;
};

export const addBook = async (user_id: number, title: string, author: string, genre: string, page_count: number) => {
    const result = await pool.query(
        `INSERT INTO books (user_id, title, author, genre, page_count)
         VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [user_id, title, author, genre, page_count]
    );
    return result.rows[0];
};

export const addNoteToBook = async (book_id: number, content: string, rating: number) => {
    const result = await pool.query(
        `INSERT INTO notes (book_id, content, rating)
         VALUES ($1, $2, $3) RETURNING *`,
        [book_id, content, rating]
    );
    return result.rows[0];
};