import "./App.css"
import { useSelector } from "react-redux";
import BookDetails from "./Components/BookDetails";
import BookCard from "./Components/BookCard";
import { useState } from "react";
import Header from "./Components/Header";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
const App = () => {
   const [selectedBooks, setBooks] = useState(null);
            const Book = useSelector((state)=>(state.Books.BookDetails))

            function editHandler(Books){
                  setBooks(Books)

                  console.log(selectedBooks)
            }

  return (
    <>
      {<ToastContainer position="top-center" autoClose={2500} theme="light" />}
      <div className="Main-Container">
        <Header />
        <BookDetails selectedBooks={selectedBooks} setBooks={setBooks} />

        <section className="books-section">
          <h2>Books List</h2>
          {Book.length === 0 ? (
            <div className="book-card empty-message">
              <i className="fa-solid fa-book-open"></i>
              <h3>No Books Added Yet!</h3>
              <p>Start building your collection by adding your first book.</p>
            </div>
          ) : (
            <div className="books-grid">
              {Book.map((book) => (
                <BookCard
                  key={book.id}
                  Books={{
                    title: book.title,
                    isbn: book.isbn,
                    date: book.date,
                    authorname: book.authorname,
                    dob: book.dob,
                    bio: book.bio,
                    id: book.id,
                  }}
                  edit={editHandler}
                />
              ))}
            </div>
          )}
        </section>

        <footer className="footer">
          <span className="footer-line"></span>

          <h5>
            Made with <i className="fa-solid fa-heart"></i> using
            <strong> React</strong>
          </h5>

          <span className="footer-line"></span>
        </footer>
      </div>
    </>
  );
}


export default App
