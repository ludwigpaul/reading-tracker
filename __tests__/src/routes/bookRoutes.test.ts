// bookRoutes.test.ts
import request from 'supertest';
import express from 'express';
import bookRoutes from '../../../src/routes/bookRoutes';

jest.mock('../../../src/repositories/bookRepository', () => ({
    getAllBooks: jest.fn(),
    addBook: jest.fn(),
    addNoteToBook: jest.fn(),
}));

jest.mock('../../../src/utils/logger', () => ({
    info: jest.fn(),
    error: jest.fn(),
}));

const { getAllBooks, addBook, addNoteToBook } = require('../../../src/repositories/bookRepository');

const app = express();
app.use(express.json());
app.use('/books', bookRoutes);

describe('bookRoutes', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('GET /books', () => {
        it('should return all books', async () => {
            getAllBooks.mockResolvedValue([{ id: 1, title: 'Test Book' }]);
            const res = await request(app).get('/books');
            expect(res.status).toBe(200);
            expect(res.body).toEqual([{ id: 1, title: 'Test Book' }]);
        });

        it('should handle database error', async () => {
            getAllBooks.mockRejectedValue(new Error('DB error'));
            const res = await request(app).get('/books');
            expect(res.status).toBe(500);
            expect(res.body).toEqual({ error: 'Database error' });
        });
    });

    describe('POST /books', () => {
        const bookData = { user_id: 1, title: 'New Book', author: 'Author', genre: 'Fiction', page_count: 123 };

        it('should add a new book', async () => {
            addBook.mockResolvedValue({ id: 2, ...bookData });
            const res = await request(app).post('/books').send(bookData);
            expect(res.status).toBe(201);
            expect(res.body).toEqual({ id: 2, ...bookData });
        });

        it('should handle database error', async () => {
            addBook.mockRejectedValue(new Error('DB error'));
            const res = await request(app).post('/books').send(bookData);
            expect(res.status).toBe(500);
            expect(res.body).toEqual({ error: 'Database error' });
        });
    });

    describe('POST /books/:id/notes', () => {
        const noteData = { content: 'Note content', rating: 5 };

        it('should add a note to a book', async () => {
            addNoteToBook.mockResolvedValue({ id: 1, ...noteData });
            const res = await request(app).post('/books/1/notes').send(noteData);
            expect(res.status).toBe(201);
            expect(res.body).toEqual({ id: 1, ...noteData });
        });

        it('should handle database error', async () => {
            addNoteToBook.mockRejectedValue(new Error('DB error'));
            const res = await request(app).post('/books/1/notes').send(noteData);
            expect(res.status).toBe(500);
            expect(res.body).toEqual({ error: 'Database error' });
        });
    });
});