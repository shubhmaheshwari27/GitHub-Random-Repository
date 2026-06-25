import { useState } from "react";
import SearchBar from "../components/SearchBar";
import RepositoryCard from "../components/RepositoryCard";
import { getRandomRepository } from "../services/repositoryService";

function Home() {
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [repository, setRepository] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (language) => {
    setSelectedLanguage(language);
    setLoading(true);
    setError("");
    setRepository(null);

    try {
      const repo = await getRandomRepository(language);
      setRepository(repo);
    } catch (err) {
      setError("Error fetching repositories");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    if (!selectedLanguage) return;

    handleSearch(selectedLanguage);
  };

  return (
    <div className="home">

      <div className="header">
        <div className="logo"></div>
        <h1>GitHub Repository Finder</h1>
      </div>

      <SearchBar
        onSearch={handleSearch}
        loading={loading}
      />

      {/* Empty State */}
      {!selectedLanguage && (
        <div className="empty-state">
          <p>Please select a language</p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="loading-state">
          <p>Loading, please wait...</p>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <>
          <div className="error-state">
            <p>{error}</p>
          </div>

          <button
            className="retry-btn"
            onClick={handleRefresh}
          >
            Click to Retry
          </button>
        </>
      )}

      {/* Success State */}
      {!loading && !error && repository && (
        <RepositoryCard
          repository={repository}
          language={selectedLanguage}
          loading={loading}
          onRefresh={handleRefresh}
        />
      )}

    </div>
  );
}

export default Home;