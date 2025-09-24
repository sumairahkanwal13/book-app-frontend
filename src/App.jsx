import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Book from './components/Book'
import BookAuthor from './components/BookByAuthor'
import BookTitle from './components/BookByTitle'
import AddBook from './components/AddBookForm'

function App() {
  

  return (
    <>
      <div>
        <Book />
        <BookTitle title="Shoe Dog" />
        <BookAuthor author="Harper Lee"/>
        <AddBook />
       
        </div>
    </>
  )
}

export default App
