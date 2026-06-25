import { useState } from "react";

const LANGUAGES = [
  "",
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C",
  "C++",
  "C#",
  "Go",
  "Rust",
  "PHP",
  "Ruby",
  "Swift",
  "Kotlin",
  "Dart",
  "HTML",
  "CSS",
  "Shell",
  "Scala",
  "R",
];

function SearchBar({onSearch, loading}){
    const [language, setLanguage] = useState("");

    const handleChange = (e) => {
        const value = e.target.value;
        setLanguage(value);

        if(value) 
            onSearch(value);
    }
    return (
        <div className="search-bar">
            <select
                value={language || ""}
                onChange={handleChange}
                disabled={loading}
            >
                <option value="">
                    Select a Language
                </option>

        {LANGUAGES.slice(1).map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
            </select>
        </div>
    )
}

export default SearchBar;