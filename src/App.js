import React, { useState, useEffect } from 'react';
import BookList from './components/BookList/BookList';
import AddBookForm from './components/AddBookForm/AddBookForm';
import Modal from './components/Modal/Modal';
import styled from 'styled-components';

const AppContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
`;

const App = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/books')
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setFilteredBooks(data);
      });
  }, []);

  useEffect(() => {
    let result = books;
    if (filter) {
      result = result.filter((book) =>
        book.title.toLowerCase().includes(filter.toLowerCase())
      );
    }
    if (sort) {
      result = [...result].sort((a, b) => a[sort].localeCompare(b[sort]));
    }
    setFilteredBooks(result);
  }, [filter, sort, books]);

  const addBook = (book) => {
    fetch('http://localhost:5000/books', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(book),
    })
      .then((res) => res.json())
      .then((newBook) => {
        setBooks([...books, newBook]);
        setIsModalOpen(false);
      });
  };

  const deleteBook = (id) => {
    fetch(`http://localhost:5000/books/${id}`, {
      method: 'DELETE',
    }).then(() => {
      setBooks(books.filter((book) => book.id !== id));
    });
  };

  return (
    <AppContainer>
      <h1>Book Library</h1>
      <button onClick={() => setIsModalOpen(true)}>Add Book</button>
      <input
        type="text"
        placeholder="Filter by title..."
        onChange={(e) => setFilter(e.target.value)}
      />
      <select onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort by</option>
        <option value="title">Title</option>
        <option value="author">Author</option>
      </select>
      <BookList books={filteredBooks} onDelete={deleteBook} />
      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <AddBookForm onAdd={addBook} />
        </Modal>
      )}
    </AppContainer>
  );
};

export default App;