import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toggleMenu } from "../utils/appSlice";
import { toggleTheme } from "../utils/themeSlice";
import { YOUTUBE_SEARCH_API } from "../utils/contants";
import { cacheResults } from "../utils/searchSlice";

const Head = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchCache = useSelector((store) => store.search);
  const isDarkMode = useSelector((store) => store.theme.isDarkMode);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.length === 0) {
        setSuggestions([]);
        return;
      }
      
      if (searchCache[searchQuery]) {
        setSuggestions(searchCache[searchQuery]);
      } else {
        getSearchSugsestions();
      }
    }, 200);

    return () => {
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery]);

  const getSearchSugsestions = async () => {
    try {
      const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
      const json = await data.json();
      
      // Extract video titles from YouTube search results
      const titles = json.items?.map(item => item.snippet.title) || [];
      setSuggestions(titles);

      // update cache
      dispatch(
        cacheResults({
          [searchQuery]: titles,
        })
      );
    } catch (error) {
      // Silently fail - search suggestions are not critical
      console.log("Search suggestions unavailable");
      setSuggestions([]);
    }
  };

  const toggleMenuHandler = () => {
    dispatch(toggleMenu());
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setShowSuggestions(false);
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
    navigate(`/search?q=${encodeURIComponent(suggestion)}`);
  };

  return (
    <div className={`sticky top-0 z-50 border-b transition-colors ${
      isDarkMode 
        ? 'bg-gray-900 border-gray-700' 
        : 'bg-white border-gray-200'
    } px-2 sm:px-4 py-2 sm:py-3`}>
      <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
        {/* Left Section */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => toggleMenuHandler()}
            className={`p-1.5 sm:p-2 rounded-full transition-colors ${
              isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
            }`}
            aria-label="Toggle menu"
          >
            <svg
              className={`w-5 h-5 sm:w-6 sm:h-6 ${isDarkMode ? 'text-white' : 'text-gray-700'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <a href="/" className="flex items-center">
            <img
              className="h-4 sm:h-5"
              alt="youtube-logo"
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/YouTube_Logo_2017.svg/2560px-YouTube_Logo_2017.svg.png"
            />
          </a>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-2xl mx-2 sm:mx-4 relative">
          <div className="flex items-center">
            <div className={`flex flex-1 items-center border rounded-full overflow-hidden shadow-sm hover:shadow-md transition-all ${
              isDarkMode 
                ? 'bg-gray-800 border-gray-600 focus-within:border-blue-400' 
                : 'bg-white border-gray-300 focus-within:border-blue-500'
            }`}>
              <input
                className={`flex-1 px-3 sm:px-6 py-1.5 sm:py-2.5 outline-none text-xs sm:text-sm ${
                  isDarkMode 
                    ? 'bg-gray-800 text-white placeholder-gray-400' 
                    : 'bg-white text-gray-900 placeholder-gray-500'
                }`}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                  if (e.key === "Escape") {
                    setShowSuggestions(false);
                  }
                }}
                placeholder="Search"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSuggestions([]);
                  }}
                  className={`px-2 sm:px-3 transition-colors ${
                    isDarkMode 
                      ? 'text-gray-400 hover:text-gray-200' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  ✕
                </button>
              )}
              <button 
                onClick={handleSearch}
                className={`px-3 sm:px-5 py-1.5 sm:py-2.5 border-l transition-colors ${
                  isDarkMode 
                    ? 'bg-gray-700 hover:bg-gray-600 border-gray-600' 
                    : 'bg-gray-50 hover:bg-gray-100 border-gray-300'
                }`}
              >
                <span className="text-base sm:text-lg">🔍</span>
              </button>
            </div>
          </div>
          {showSuggestions && suggestions.length > 0 && (
            <div className={`absolute left-0 right-0 sm:left-1/2 sm:right-auto sm:transform sm:-translate-x-1/2 mt-1 py-2 w-full sm:max-w-2xl shadow-2xl rounded-2xl border z-50 max-h-96 overflow-y-auto ${
              isDarkMode 
                ? 'bg-gray-800 border-gray-700' 
                : 'bg-white border-gray-200'
            }`}>
              <ul>
                {suggestions.map((s, index) => (
                  <li 
                    key={index}
                    onMouseDown={() => handleSuggestionClick(s)}
                    className={`py-2 sm:py-3 px-3 sm:px-5 cursor-pointer transition-colors flex items-start gap-2 sm:gap-3 group ${
                      isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                    }`}
                  >
                    <span className={`mt-0.5 flex-shrink-0 text-sm sm:text-base ${
                      isDarkMode 
                        ? 'text-gray-500 group-hover:text-blue-400' 
                        : 'text-gray-400 group-hover:text-blue-500'
                    }`}>🔍</span>
                    <span className={`text-xs sm:text-sm line-clamp-2 ${
                      isDarkMode 
                        ? 'text-gray-300 group-hover:text-white' 
                        : 'text-gray-700 group-hover:text-gray-900'
                    }`}>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-1 sm:gap-3">
          <button
            onClick={() => dispatch(toggleTheme())}
            className={`p-1.5 sm:p-2 rounded-full transition-colors ${
              isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
            }`}
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? (
              <span className="text-xl sm:text-2xl">☀️</span>
            ) : (
              <span className="text-xl sm:text-2xl">🌙</span>
            )}
          </button>
          <img
            className="h-6 w-6 sm:h-8 sm:w-8 rounded-full cursor-pointer"
            alt="user"
            src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
          />
        </div>
      </div>
    </div>
  );
};

export default Head;