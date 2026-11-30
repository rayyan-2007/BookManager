
import { deleteBook } from './Slice/BookSlice';
import { useDispatch } from 'react-redux';
import { toast } from "react-toastify";
 
const BookCard = ({ Books, edit }) => {
  const dispatch = useDispatch();

  return (
    <div className="book-card">
      <div className="card-header">
        <h3 className='H3'>
          <i className="fa-solid fa-book-open"></i>
          {Books.title}
        </h3>
        <span className="book-icon">
          <i className="fa-solid fa-book"></i>
        </span>
      </div>

      <div className="card-details">
        <p>
          <i className="fa-solid fa-barcode"></i> {Books.isbn}
        </p>
        <p>
          <i className="fa-solid fa-calendar-days"></i> {Books.date}
        </p>
        <p>
          <i className="fa-solid fa-user"></i> {Books.authorname}
        </p>
        <p>
          <i className="fa-solid fa-cake-candles"></i> {Books.dob}
        </p>
        <p>
          <i className="fa-solid fa-file-lines"></i> {Books.bio}
        </p>
      </div>

      <div className="card-buttons">
        <button className='edit'  onClick={() => edit(Books)}>
          <i className=" edits fa-solid fa-pen"></i> Edit
        </button>

        <button className='delete' 
        onClick={() => {
    dispatch(deleteBook(Books.id));
    toast.success("Book deleted successfully!");
}}>
          <i className=" deletes fa-solid fa-trash"></i> Delete
        </button>
      </div>
    </div>
  );
};
export default BookCard
