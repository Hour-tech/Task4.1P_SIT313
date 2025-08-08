import React from "react";
import './Header.css';

function Header() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">DEV@Deakin</a>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <form className="d-flex me-auto" role="search">
            <div className="searchBar">
              <span className="material-symbols-outlined searchbar">
                search
              </span>
              <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
            </div>
          </form>

          <ul className="navbar-nav">
            <li className="nav-item me-3">
              <a className="nav-link active" aria-current="page" href="#">Post</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Login</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;