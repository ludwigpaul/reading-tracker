// bookService.ts
import * as bookRepository from '../repositories/bookRepository';

export const getAllBooks = async () => {
    return bookRepository.getAllBooks();
};

export const addBook = async (bookData: any) => {
    const { title, author, year, genre, notes } = bookData;
    return bookRepository.addBook(title, author, year, genre, notes);
};

export const addNoteToBook = async (bookId: number, noteData: any) => {
    const { note, date } = noteData;
    return bookRepository.addNoteToBook(bookId, note, date);
};