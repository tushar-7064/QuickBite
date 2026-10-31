import { useState } from "react";
import { FaSearch, FaMicrophone, FaRobot } from "react-icons/fa";
import "./SearchBar.css";

const SearchBar = ({ onSearch }) => {
  const [search, setSearch] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (onSearch) {
      onSearch(search);
    }
  };

  return (
    <div className="searchbar-container">
      <form className="searchbar" onSubmit={handleSubmit}>
        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search food, restaurants, cuisines..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          type="button"
          className="voice-btn"
          title="Voice Search"
        >
          <FaMicrophone />
        </button>

        <button
          type="submit"
          className="search-btn"
        >
          Search
        </button>
      </form>

      <div className="ai-search">
        <FaRobot />
        <span>
          AI Suggestion:
          <strong> "Healthy breakfast under ₹250"</strong>
        </span>
      </div>
    </div>
  );
};

export default SearchBar;