

/*function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App*/



import React, { useState } from 'react';
import axios from 'axios';
import './App.css';
import githubLogo from '/github.svg'

function App() {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState('');

  const fetchGitHubData = async () => {
    try {
      const userRes = await axios.get(`https://api.github.com/users/${username}`);
      const repoRes = await axios.get(`https://api.github.com/users/${username}/repos`);
      setUserData(userRes.data);
      setRepos(repoRes.data);
      setError('');
    } catch (err) {
      setError('User not found or API error.');
      setUserData(null);
      setRepos([]);
    }
  };

  return (
    <div className="App">
      <h1>GitHub Explorer</h1>
      <div className="search">
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={fetchGitHubData}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {userData && (
        <div className="user-profile">
          <img src={userData.avatar_url} alt="avatar" />
          <h2>{userData.name || userData.login}</h2>
          <p>{userData.bio}</p>
          <p>📍 {userData.location}</p>
          <p>👥 {userData.followers} followers</p>
          <a href={userData.html_url} target="_blank" rel="noopener noreferrer">View Profile</a>
        </div>
      )}

      {repos.length > 0 && (
        <div className="repos">
          <h3>Public Repositories</h3>
          <ul>
            {repos.map(repo => (
              <li key={repo.id}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                  {repo.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App




