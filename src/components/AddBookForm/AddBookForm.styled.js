import styled from 'styled-components';

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Input = styled.input`
  padding: 10px;
  border: 1px solid #ccc;
`;

export const Button = styled.button`
  padding: 10px;
  background-color: green;
  color: white;
  border: none;
  cursor: pointer;
`;

export const ErrorMessage = styled.p`
  color: red;
  margin: 0;
`;