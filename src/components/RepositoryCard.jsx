import {
  FaStar,
  FaCodeBranch,
  FaExclamationCircle,
  FaExternalLinkAlt,
} from "react-icons/fa";

function RepositoryCard({ repository, onRefresh, loading }) {
  if (!repository) return null;

  return (
    <>
      <div className="repository-card">
        <div className="card-header">
          <h2>{repository.name}</h2>

          <a
            href={repository.html_url}
            target="_blank"
            rel="noreferrer"
          >
            <FaExternalLinkAlt />
          </a>
        </div>

        <p className="description">
          {repository.description || "No description available."}
        </p>

        <div className="repo-footer">
          <span className="language">
            <span className="language-dot"></span>
            {repository.language || "Unknown"}
          </span>

          <span>
            <FaStar />
            {repository.stargazers_count.toLocaleString()}
          </span>

          <span>
            <FaCodeBranch />
            {repository.forks_count.toLocaleString()}
          </span>

          <span>
            <FaExclamationCircle />
            {repository.open_issues_count.toLocaleString()}
          </span>
        </div>
      </div>

      <button
        className="refresh-btn"
        onClick={onRefresh}
        disabled={loading}
      >
        {loading ? "Loading..." : "Refresh"}
      </button>
    </>
  );
}

export default RepositoryCard;