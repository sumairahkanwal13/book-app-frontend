 import useFetch from "../useFetch";

const BookTitle = ({ title }) => {
  const { data, error, loading } = useFetch(`http://localhost:3000/books/title/${title}`);

  if (loading) return <p>Loading....</p>;
  if (error) return <p>Error occurred while fetching data.</p>;

  return data ? (
    <div>
      <h2>{data.title}</h2>
      <p>Author: {data.author}</p>
      <p>Published Year: {data.publishedYear}</p>
      <p>Genre: {data.genre}</p>
    </div>
  ) : null;
};

export default BookTitle;
