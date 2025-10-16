import React from 'react';
import { Item, DeleteButton } from './BookItem.styled';

const BookItem = ({ book, onDelete }) => {
  return (
    <Item>
      <div>
        <strong>{book.title}</strong> by {book.author} ({book.year})
      </div>
      <DeleteButton onClick={() => onDelete(book.id)}>Delete</DeleteButton>
    </Item>
  );
};

export default BookItem;