import React, { useState, useEffect } from "react";
import { Link, useHistory } from "react-router-dom";
import "./Header.css";

import MenuIcon from "@material-ui/icons/Menu";
import ClearIcon from "@material-ui/icons/Clear";

function Header() {
  const [menutoggle, setMenutoggle] = useState(false);
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const history = useHistory(); // ✅ Correct hook for React Router v5

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    if (loggedInUser) {
      setUser(loggedInUser);
    }
  }, []);

  const Toggle = () => {
    setMenutoggle(!menutoggle);
  };

  const closeMenu = () => {
    setMenutoggle(false);
  };

  // 🔍 Handle search submit
  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    // ✅ Navigate using history.push()
    history.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    setSearchQuery("");
  };

  return (
    <div className="header">
      <div className="logo-nav">
        <Link to="/">LIBRARY</Link>
      </div>

      <div className="nav-right">
        {/* 🔍 Search bar */}
        <form onSubmit={handleSearch}>
          <input
            className="search-input"
            type="text"
            placeholder="Search a Book"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>

        <ul className={menutoggle ? "nav-options active" : "nav-options"}>
          <li className="option" onClick={closeMenu}>
            <Link to="/">Home</Link>
          </li>
          <li className="option" onClick={closeMenu}>
            <Link to="/books">Books</Link>
          </li>
          <li className="option" onClick={closeMenu}>
            <Link to={user ? "/dashboard" : "/signin"}>
              {user ? "Dashboard" : "SignIn"}
            </Link>
          </li>
        </ul>
      </div>

      <div className="mobile-menu" onClick={Toggle}>
        {menutoggle ? (
          <ClearIcon className="menu-icon" style={{ fontSize: 40 }} />
        ) : (
          <MenuIcon className="menu-icon" style={{ fontSize: 40 }} />
        )}
      </div>
    </div>
  );
}

export default Header;
