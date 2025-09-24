import { useState } from "react";
import useFetch from "../useFetch";

const Book = () => {
  const [ succcessMessage, setSuccessMessage ] = useState("")
  const { data, loading, error } = useFetch("http://localhost:3000/books");

  if (loading) return <p>Loading......</p>;
  if (error) return <p>Error occurred while fetching data.</p>;

  const handleDelete = async(bookId) =>{
    try{
     const response = await fetch(`http://localhost:3000/books/${bookId}`, 
      { method: "DELETE" }
     );

     if(!response.ok){
      throw "Failed to delete book."
     }

     const data = await response.json();
     if(data){
      setSuccessMessage("Book deleted successfully.")
      window.location.reload();
     }

    }catch(error){
      console.log(error)
    }
  }

return (
    <div>
        <h3>All Books</h3>
      <ul>
        {data?.map((book) => (
          <li key={book._id}>{book.title}{" "} <button onClick={() => handleDelete(book._id)}>Delete</button></li>
        ))}
      </ul>
      <p>{succcessMessage}</p>
    </div>
  );

};

export default Book;

