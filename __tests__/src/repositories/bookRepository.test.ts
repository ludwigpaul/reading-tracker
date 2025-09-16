import { pool } from '../../../config/db';
import { getAllBooks, addBook, addNoteToBook } from '../../../src/repositories/bookRepository';

jest.mock('../../../config/db', () => ({
    pool: {
        query: jest.fn(),
    },
}));

describe('bookRepository', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test('getAllBooks should return all books', async () => {
        const mockBooks = [{ id: 1, title: 'Book 1' }, { id: 2, title: 'Book 2' }];
        (pool.query as unknown as jest.Mock).mockResolvedValue({ rows: mockBooks });

        const result = await getAllBooks();

        expect(pool.query).toHaveBeenCalledWith(
            expect.stringContaining('SELECT * FROM books ORDER BY created_at DESC')
        );
        expect(result).toEqual(mockBooks);
    });

    test('addBook should insert a book and return it', async () => {
        const mockBook = { id: 1, user_id: 1, title: 'New Book', author: 'Author', genre: 'Fiction', page_count: 300 };
        (pool.query as unknown as jest.Mock).mockResolvedValue({ rows: [mockBook] });

        const result = await addBook(1, 'New Book', 'Author', 'Fiction', 300);

        expect(pool.query).toHaveBeenCalledWith(
            expect.stringContaining('INSERT INTO books (user_id, title, author, genre, page_count)'),
            [1, 'New Book', 'Author', 'Fiction', 300]
        );
        expect(result).toEqual(mockBook);
    });

    test('addNoteToBook should insert a note and return it', async () => {
        const mockNote = { id: 1, book_id: 1, content: 'Great book!', rating: 5 };
        (pool.query as unknown as jest.Mock).mockResolvedValue({ rows: [mockNote] });

        const result = await addNoteToBook(1, 'Great book!', 5);

        expect(pool.query).toHaveBeenCalledWith(
            expect.stringContaining('INSERT INTO notes (book_id, content, rating)'),
            [1, 'Great book!', 5]
        );
        expect(result).toEqual(mockNote);
    });
});