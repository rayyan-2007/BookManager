import React from 'react'
    import bookImage from "../assets/book-illustration-transparent.png";
const Header = () => {
  return (
    <div className="header">
      <div className="logo-container">
        <div className="header-image">
          <img src={bookImage} alt="Stack of books" />
        </div>
      </div>

      <div className="text-container">
        <h1 className="H1">Book Manager</h1>
        <h4 className="H2">Manage your books easily</h4>
      </div>
    </div>
  );
}

export default Header
