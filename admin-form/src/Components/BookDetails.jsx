import React from 'react'
import { useFormik } from 'formik';
import * as yup from "yup";
import { AddBook } from './Slice/BookSlice';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { editBook } from './Slice/BookSlice';
import { toast } from "react-toastify";

const BookDetails = ({selectedBooks , setBooks}) => {

  const dispatch = useDispatch();
    const formik = useFormik({
      initialValues: {
        title: "",
        isbn: "",
        date: "",
        authorname: "",
        dob: "",
        bio: "",
      },

      validationSchema: yup.object({
        title: yup.string().required("Required*"),
        isbn: yup
          .string()
          .min(10, "ISBN must be 10 characters")
          .max(13, "Do not exceed more than 13 characters")
          .required("Required*")
          .matches(
            /^(?:\d{9}[\dXx]|\d{13})$/,
            "Enter a valid ISBN-10 or ISBN-13",
          ),
        date: yup
          .date()
          .required("Required*")
          .max(new Date(), "Publication date cannot be in the future"),
        authorname: yup
          .string()
          .matches(/^[a-zA-Z\s]+$/, "Author name should contain only letters")
          .required("Required*"),
        dob: yup
          .date()
          .required("Required*")
          .max(new Date(), "Date of birth cannot be in the future"),
        bio: yup

          .string()
          .required("Required*")
          .max(500, "Biography cannot exceed more than 500 characters")
          .matches(/^[a-zA-Z\s]+$/, "Biography should contain only letters"),
      }),

      onSubmit: (values) => {
        console.log("Form Submitted!");
        console.log(values);

    if (selectedBooks) {
      dispatch(editBook({ ...values, id: selectedBooks.id }));
      toast.success("Book updated successfully!");
      setBooks(null);
    } else {
      dispatch(
        AddBook({
          ...values,
          id: crypto.randomUUID(),
        }),
      );
      toast.success("Book added successfully!");
    }
        formik.resetForm();
      }
      
    })
 {

useEffect(() => {
       if(selectedBooks){
      formik.setValues(selectedBooks);
   }
   }, [selectedBooks]);                        
 }
  
 
    
    // console.log(formik.touched);
    //  console.log(formik.errors);
  return (
    <>
      <form className="form-parent" onSubmit={formik.handleSubmit}>
        <h2 className="form-heading">Add/Edit Book Details</h2>

        {/* First column */}
        <div className="form-field">
          <label>
            Title <span>*</span>
          </label>
          <div className="input-group">
            <i className="fa-solid fa-book"></i>
            <input
              type="text"
              placeholder="Enter book title"
              {...formik.getFieldProps("title")}
            />
          </div>
          {formik.touched.title && formik.errors.title && (
            <p>{formik.errors.title}</p>
          )}
        </div>

        {/* Second column */}
        <div className="form-field">
          <label>
            ISBN <span>*</span>
          </label>
          <div className="input-group">
            <i className="fa-solid fa-barcode"></i>
            <input
              type="text"
              placeholder="Enter ISBN"
              {...formik.getFieldProps("isbn")}
            />
          </div>
          {formik.touched.isbn && formik.errors.isbn && (
            <p>{formik.errors.isbn}</p>
          )}
        </div>

        {/* Third column */}
        <div className="form-field">
          <label>
            Publication Date <span>*</span>
          </label>
          <div className="input-group">
            <i className="fa-solid fa-calendar-days"></i>
            <input type="date" {...formik.getFieldProps("date")} />
          </div>
          {formik.touched.date && formik.errors.date && (
            <p>{formik.errors.date}</p>
          )}
        </div>

        {/* Fourth column */}
        <div className="form-field">
          <label>
            Author Name <span>*</span>
          </label>
          <div className="input-group">
            <i className="fa-solid fa-user"></i>
            <input
              type="text"
              placeholder="Enter author name"
              {...formik.getFieldProps("authorname")}
            />
          </div>
          {formik.touched.authorname && formik.errors.authorname && (
            <p>{formik.errors.authorname}</p>
          )}
        </div>

        {/* Fifth column */}
        <div className="form-field">
          <label>
            Date of Birth <span>*</span>
          </label>
          <div className="input-group">
            <i className="fa-solid fa-calendar-days"></i>
            <input type="date" {...formik.getFieldProps("dob")} />
          </div>
          {formik.touched.dob && formik.errors.dob && (
            <p>{formik.errors.dob}</p>
          )}
        </div>

        {/* Sixth column */}
        <div className="form-field">
          <label>
            Bio <span>*</span>
          </label>
          <div className="input-group">
            <i className="fa-solid fa-file-lines"></i>
            <textarea
              placeholder="Enter short bio"
              {...formik.getFieldProps("bio")}
            />
          </div>
          {formik.touched.bio && formik.errors.bio && (
            <p>{formik.errors.bio}</p>
          )}
        </div>

        <div className="btn-p">
          <button className="button" type="submit">
            <i className="fa-solid fa-floppy-disk same"></i>
            {selectedBooks ? "Update" : "Add Book"}
          </button>

          <button
            className="reset"
            type="button"
            onClick={() => formik.resetForm()}
          >
            <i className="fa-solid fa-rotate-right sames"></i>
            Reset
          </button>
        </div>
      </form>
    </>
  );

}


export default BookDetails

