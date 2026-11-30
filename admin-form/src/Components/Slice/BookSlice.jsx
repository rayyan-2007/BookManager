import { createSlice } from "@reduxjs/toolkit";

const BookSlice = createSlice({

    name: "Book",

    initialState: {
        BookDetails: []
    },

    reducers: {
        AddBook: (state, action) => {
            state.BookDetails.push(action.payload);
        },

        deleteBook: (state, action) => {
            state.BookDetails = state.BookDetails.filter((book) => {
                // Keeps books whose IDs don't match.
                return book.id !== action.payload;
            });
        },

        editBook: (state, action) => {
            const book = state.BookDetails.find((item) =>
                item.id === action.payload.id
            );

            if (book) {
                book.title = action.payload.title;
                book.isbn = action.payload.isbn;
                book.date = action.payload.date;
                book.authorname = action.payload.authorname;
                book.dob = action.payload.dob;
                book.bio = action.payload.bio;
            }
        }
    }
});

export const { AddBook, deleteBook, editBook } = BookSlice.actions;

export default BookSlice.reducer;


