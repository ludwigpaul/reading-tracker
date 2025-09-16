import { Request, Response } from 'express';
import * as bookService from '../services/bookService';

// GET /books
export const getAllBooks = async (req: Request, res: Response) => {
    try {
        const books = await bookService.getAllBooks();
        res.json(books);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch books' });
    }
};

// POST /books
export const addBook = async (req: Request, res: Response) => {
    try {
        const book = await bookService.addBook(req.body);
        res.status(201).json(book);
    } catch (error) {
        res.status(400).json({ error: 'Failed to add book' });
    }
};

// POST /books/:id/notes
export const addNoteToBook = async (req: Request, res: Response) => {
    try {
        const bookId = Number(req.params.id);
        const note = await bookService.addNoteToBook(bookId, req.body);
        res.status(201).json(note);
    } catch (error) {
        res.status(400).json({ error: 'Failed to add note' });
    }
};