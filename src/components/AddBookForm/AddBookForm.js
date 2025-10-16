import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Form, Input, Button, ErrorMessage } from './AddBookForm.styled';

const schema = yup.object().shape({
  title: yup.string().required(),
  author: yup.string().required(),
  year: yup.number().required().positive().integer(),
  genre: yup.string().required(),
  slug: yup.string(),
});

const AddBookForm = ({ onAdd }) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const titleValue = watch('title');

  // Це поганий підхід, як і вимагалось в завданні
  useEffect(() => {
    if (titleValue) {
      const slug = titleValue.toLowerCase().replace(/\s+/g, '-');
      setValue('slug', slug);
    }
  }, [titleValue, setValue]);

  // Кращий підхід
  const handleTitleChange = (event) => {
    const title = event.target.value;
    setValue('title', title, { shouldValidate: true });
    const slug = title.toLowerCase().replace(/\s+/g, '-');
    setValue('slug', slug);
  };

  const onSubmit = (data) => {
    onAdd(data);
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Input placeholder="Title" {...register('title')} onChange={handleTitleChange} />
      {errors.title && <ErrorMessage>{errors.title.message}</ErrorMessage>}
      <Input placeholder="Author" {...register('author')} />
      {errors.author && <ErrorMessage>{errors.author.message}</ErrorMessage>}
      <Input type="number" placeholder="Year" {...register('year')} />
      {errors.year && <ErrorMessage>{errors.year.message}</ErrorMessage>}
      <Input placeholder="Genre" {...register('genre')} />
      {errors.genre && <ErrorMessage>{errors.genre.message}</ErrorMessage>}
      <Input placeholder="Slug" {...register('slug')} readOnly />
      <Button type="submit">Add Book</Button>
    </Form>
  );
};

export default AddBookForm;