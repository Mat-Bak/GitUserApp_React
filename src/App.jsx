import { useState, useEffect } from 'react';
import './App.css';

export default function GetUserApp(){
  const [searchText, setSearchText] = useState('');
  const [allUsers, setAllUsers] = useState([]);
  const [error, setError] = useState(null);

  // Fetch users on mount
  useEffect(() => {
    fetch('https://api.github.com/users')
    .then(res => {
      if(!res.ok){
        throw new Error('Failed to fetch users');
      }
      return res.json();
    })
    .then(data =>{
      setAllUsers(data);
      setError(null);
    })
    .catch(err => setError(err.message));
},[]);

// Filter users as you type
const searchUserFunction = allUsers.filter(user =>
    user.login.toLowerCase().includes(searchText.toLowerCase())
  );

  // If searchText is not empty and userData is available, display user info
  
return (
  <div className='GitUserApp'>
    <h1>GitHub User Search</h1>
    <input type="text" placeholder="Enter GitHub username" value={searchText} onChange={(e) => setSearchText(e.target.value)}
    />
    {error && <p style={{color: 'red'}}>{error}</p>}
    <div className="users-list">
      {searchUserFunction.map(user => (
        <div key={user.id} className="user-info">
          <img src={user.avatar_url} alt={user.login} width={80} />
          <h2>{user.login}</h2>
          <a href={user.html_url} target="_blank" rel="noopener noreferrer">
            View Profile
          </a>
        </div>
      ))}
    </div>
  </div>
);}