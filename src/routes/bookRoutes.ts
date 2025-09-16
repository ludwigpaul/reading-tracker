import { Router } from 'express';
import {
    getAllBooks,
    addBook,
    addNoteToBook
} from '../controllers/bookController';

const router = Router();

// GET /books - Fetch all books
router.get('/', getAllBooks);

// POST /books - Create a new book
router.post('/', addBook);

// POST /books/:id/notes - Add a note to a book
router.post('/:id/notes', addNoteToBook);

export default router;