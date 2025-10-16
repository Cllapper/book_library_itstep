import React from 'react';
import BookItem from '../BookItem/BookItem';
import { List } from './BookList.styled';

const BookList = ({ books, onDelete }) => {
  return (
    <List>
      {books.map((book) => (
        <BookItem key={book.id} book={book} onDelete={onDelete} />
      ))}
    </List>
  );
};

export default BookList;