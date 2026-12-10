import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import axios from "axios";

function App() {
  const [username, setUsername] = useState("");
  const [searchUser, setSearchUser] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = useCallback(() => {
    if (username.trim()) {
      setSearchUser(username.trim());
    }
  }, [username]);

  useEffect(() => {
    if (!searchUser) return;

    const controller = new AbortController();

    const fetchGitHubData = async () => {
      try {
        setLoading(true);
        setError("");

        const userResp = await axios.get(
          `https://api.github.com/users/${searchUser}`,
          { signal: controller.signal }
        );

        const repoResp = await axios.get(
          `https://api.github.com/users/${searchUser}/repos`,
          {
            params: { sort: "updated", per_page: 5 },
            signal: controller.signal,
          }
        );

        setUser(userResp.data);
        setRepos(repoResp.data);
      } catch (err) {
        // Abort/cancel handling for axios
        if (err.name === "CanceledError" || err.code === "ERR_CANCELED") {
          return;
        }

        // Map axios error to user-friendly message
        if (err.response?.status === 404) {
          setError("GitHub user not found");
        } else {
          setError(err.message || "An error occurred");
        }

        setUser(null);
        setRepos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();

    return () => {
      controller.abort();
    };
  }, [searchUser]);

  const developerLevel = useMemo(() => {
    if (!user) return "";

    if (user.public_repos > 50) {
      return "Active Developer";
    }

    if (user.public_repos > 10) {
      return "Regular Developer";
    }

    return "Beginner";
  }, [user]);

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "30px auto",
        fontFamily: "Arial",
      }}
    >
      <h1>GitHub User Search</h1>

      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
          }}
        />

        <button onClick={handleSearch}>Search User</button>
      </div>

      {loading && <h3 style={{ color: "blue" }}>Loading...</h3>}

      {error && <h3 style={{ color: "red" }}>{error}</h3>}

      {user && !loading && (
        <div
          style={{
            marginTop: "20px",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "10px",
          }}
        >
          <img
            src={user.avatar_url}
            alt={user.login}
            width="120"
            style={{ borderRadius: "50%" }}
          />

          <h2>{user.name || user.login}</h2>

          <p>
            <strong>Username:</strong> {user.login}
          </p>

          <p>
            <strong>Followers:</strong> {user.followers}
          </p>

          <p>
            <strong>Following:</strong> {user.following}
          </p>

          <p>
            <strong>Repositories:</strong> {user.public_repos}
          </p>

          <p>
            <strong>Developer Type:</strong> {developerLevel}
          </p>

          <h3>Recent Repositories</h3>

          {repos.length > 0 ? (
            <ul>
              {repos.map((repo) => (
                <li key={repo.id}>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {repo.name}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p>No repositories found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;