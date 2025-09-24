import useFetch from "../useFetch";


const BookAuthor = ({author}) =>{
    const { data, loading, error } = useFetch(`http://localhost:3000/books/author/${author}`);

    if(loading) return <p>Loading.....</p>
    if(error) {return <p>error occurred while fetching data.</p>}
    

    return (
        <div>
            <h2>Book By {author}</h2>
            <ul>
                {data && data?.map((book) => (
                    <li key={book._id}>{book.title}</li>
                ))}
            </ul>
        </div>
    )

}

export default BookAuthor;