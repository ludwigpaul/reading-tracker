import React, { useEffect, useState } from 'react';
import {
  GlobalStyle,
  Container,
  Header,
  Card,
  Title,
  Main,
  Sidebar,
  Content,
  StyledInput,
  StyledTextarea,
  StyledButton
} from './AppStyles';

type Book = {
  id: number;
  title: string;
  author: string;
  genre: string;
  page_count: number;
  notes?: { content: string; rating: number }[];
};

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({ title: '', author: '', genre: '', page_count: '' });
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [noteBookId, setNoteBookId] = useState<number | null>(null);
  const [noteForm, setNoteForm] = useState({ content: '', rating: '' });

  useEffect(() => {
    fetch('http://localhost:5000/books')
        .then(res => {
          if (!res.ok) throw new Error('Network response was not ok');
          return res.json();
        })
        .then(data => {
          setBooks(data);
          setLoading(false);
        })
        .catch(err => {
          setError(err.message);
          setLoading(false);
        });
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    fetch('http://localhost:5000/books', { // <-- use full backend URL
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: form.title,
        author: form.author,
        genre: form.genre,
        page_count: Number(form.page_count),
        user_id: 1
      })
    })
        .then(res => res.json())
        .then(newBook => {
          setBooks([...books, newBook]);
          setForm({ title: '', author: '', genre: '', page_count: '' });
        });
  };


  const openNoteModal = (bookId: number) => {
    setNoteBookId(bookId);
    setNoteForm({ content: '', rating: '' });
    setShowNoteModal(true);
  };

  const handleNoteFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setNoteForm({ ...noteForm, [e.target.name]: e.target.value });
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (noteBookId === null) return;
    fetch(`http://localhost:5000/books/${noteBookId}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: noteForm.content,
        rating: Number(noteForm.rating)
      })
    })
        .then(res => res.json())
        .then(note => {
          setBooks(books.map(book =>
              book.id === noteBookId
                  ? { ...book, notes: [...(book.notes || []), note] }
                  : book
          ));
          setShowNoteModal(false);
        });
  };

  return (
      <>
        <GlobalStyle />
        <Container>
          <Header>
            <Title>Reading Tracker</Title>
            <p>Track your books, notes, and ratings</p>
          </Header>
          <Main>
            <Sidebar>
              <strong>Menu</strong>
              <ul>
                <li>Home</li>
                <li>Features</li>
                <li>About</li>
              </ul>
            </Sidebar>
            <Content>
              <Card>
                <h2>Add New Book</h2>
                <form onSubmit={handleAddBook}>
                  <StyledInput
                      name="title"
                      placeholder="Title"
                      value={form.title}
                      onChange={handleFormChange}
                      required
                  />
                  <StyledInput
                      name="author"
                      placeholder="Author"
                      value={form.author}
                      onChange={handleFormChange}
                      required
                  />
                  <StyledInput
                      name="genre"
                      placeholder="Genre"
                      value={form.genre}
                      onChange={handleFormChange}
                      required
                  />
                  <StyledInput
                      name="page_count"
                      placeholder="Page Count"
                      type="number"
                      value={form.page_count}
                      onChange={handleFormChange}
                      required
                  />
                  <StyledButton type="submit">Add Book</StyledButton>
                </form>
              </Card>
              <Card>
                <h2>Books</h2>
                {loading && <p>Loading...</p>}
                {error && <p style={{ color: 'red' }}>{error}</p>}
                {!loading && !error && (
                    <ul>
                      {books.map(book => (
                          <li key={book.id} style={{ marginBottom: 16 }}>
                            <strong>{book.title}</strong> by {book.author} ({book.genre}, {book.page_count} pages)
                            <StyledButton
                                type="button"
                                onClick={() => openNoteModal(book.id)}
                                style={{ marginLeft: 8, padding: '0.4rem 1rem', fontSize: '0.95rem' }}
                            >
                              Add Note
                            </StyledButton>
                            {book.notes && book.notes.length > 0 && (
                                <ul>
                                  {book.notes.map((note, idx) => (
                                      <li key={idx}>
                                        Note: {note.content} | Rating: {note.rating}
                                      </li>
                                  ))}
                                </ul>
                            )}
                          </li>
                      ))}
                    </ul>
                )}
              </Card>
            </Content>
          </Main>
          {showNoteModal && (
              <div
                  style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                  }}
              >
                <div style={{ background: '#fff', padding: 32, borderRadius: 14, minWidth: 320, boxShadow: '0 8px 32px rgba(99,102,241,0.13)' }}>
                  <h3 style={{ marginTop: 0 }}>Add Note & Rating</h3>
                  <form onSubmit={handleAddNote}>
                    <StyledTextarea
                        name="content"
                        placeholder="Note"
                        value={noteForm.content}
                        onChange={handleNoteFormChange}
                        required
                    />
                    <StyledInput
                        name="rating"
                        placeholder="Rating (1-5)"
                        type="number"
                        min="1"
                        max="5"
                        value={noteForm.rating}
                        onChange={handleNoteFormChange}
                        required
                    />
                    <div style={{ marginTop: 12 }}>
                      <StyledButton type="submit">Add</StyledButton>
                      <StyledButton
                          type="button"
                          onClick={() => setShowNoteModal(false)}
                          style={{ background: '#e0e7ff', color: '#6366f1' }}
                      >
                        Cancel
                      </StyledButton>
                    </div>
                  </form>
                </div>
              </div>
          )}
        </Container>
      </>
  );
};

export default App;