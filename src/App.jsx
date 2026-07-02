import { useState } from "react";
import "./App.css";

const NOT_FOUND_MESSAGE =
  "Nenhum perfil foi encontrado com esse nome de usuário. Tente novamente";

function GithubMark() {
  return (
    <svg
      aria-hidden="true"
      className="brand-mark"
      viewBox="0 0 98 96"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="currentColor"
        d="M49 0C21.9 0 0 22 0 49.2c0 21.8 14 40.3 33.5 46.8 2.4.5 3.3-1 3.3-2.3 0-1.1-.1-4.9-.1-8.9-13.6 3-16.4-5.8-16.4-5.8-2.2-5.7-5.4-7.2-5.4-7.2-4.4-3.1.3-3 .3-3 4.9.4 7.4 5 7.4 5 4.3 7.5 11.4 5.3 14.2 4 .4-3.1 1.7-5.3 3.1-6.5-10.8-1.2-22.2-5.4-22.2-24.3 0-5.4 1.9-9.8 5-13.2-.5-1.2-2.2-6.2.5-12.9 0 0 4.1-1.3 13.4 5.1a46.2 46.2 0 0 1 24.4 0c9.3-6.4 13.4-5.1 13.4-5.1 2.7 6.7 1 11.7.5 12.9 3.1 3.4 5 7.8 5 13.2 0 18.9-11.4 23-22.3 24.2 1.8 1.5 3.3 4.5 3.3 9.1 0 6.6-.1 11.8-.1 13.4 0 1.3.9 2.8 3.3 2.3A49.2 49.2 0 0 0 98 49.2C98 22 76.1 0 49 0Z"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="search-icon"
      viewBox="0 0 26 26"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="11"
        cy="11"
        r="7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16.5 16.5 23 23"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function App() {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (event) => {
    event.preventDefault();

    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      setProfile(null);
      setError(NOT_FOUND_MESSAGE);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://api.github.com/users/${trimmedUsername}`,
      );

      if (!response.ok) {
        throw new Error("Profile not found");
      }

      const data = await response.json();

      setProfile({
        avatarUrl: data.avatar_url,
        name: data.name || data.login,
        bio: data.bio || "Usuário sem bio disponível.",
      });
      setError("");
    } catch {
      setProfile(null);
      setError(NOT_FOUND_MESSAGE);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <div className="page-glow" aria-hidden="true" />
      <div className="page-dots" aria-hidden="true" />

      <section className="app-panel">
        <header className="app-header">
          <GithubMark />
          <h1>Perfil GitHub</h1>
        </header>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Digite um usuário do Github"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            aria-label="Digite um usuário do Github"
          />
          <button type="submit" aria-label="Buscar perfil no GitHub">
            <SearchIcon />
          </button>
        </form>

        {isLoading && (
          <div className="feedback-card feedback-loading">
            <p>Carregando perfil...</p>
          </div>
        )}

        {!isLoading && error && (
          <div className="feedback-card feedback-error" role="alert">
            <p>{error}</p>
          </div>
        )}

        {!isLoading && profile && (
          <article className="profile-card">
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="profile-avatar"
            />
            <div className="profile-content">
              <h2>{profile.name}</h2>
              <p>{profile.bio}</p>
            </div>
          </article>
        )}
      </section>
    </main>
  );
}

export default App;
