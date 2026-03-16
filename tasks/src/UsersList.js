import React, { useState, useEffect } from "react";

const UsersList = () => {

  // Counter State
  const [count, setCount] = useState(0);

  // Input State
  const [input, setInput] = useState("");

  // Toggle State
  const [showText, setShowText] = useState(true);

  // Users State
  const [users, setUsers] = useState([]);

  // Filtered Users
  const [filteredUsers, setFilteredUsers] = useState([]);

  // Loading State
  const [loading, setLoading] = useState(false);

  // Fetch Trigger
  const [fetchData, setFetchData] = useState(false);

  // Timer State
  const [timer, setTimer] = useState(0);

  // 4️⃣ Component Mounted
  useEffect(() => {
    console.log("Component Mounted");
  }, []);

  // 2️⃣ Counter Log
  useEffect(() => {
    console.log("Updated Count:", count);
  }, [count]);

  // 5️⃣ Update Document Title
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  // 3️⃣ Input Value Console
  useEffect(() => {
    console.log("Input Value:", input);
  }, [input]);

  // 6️⃣ API Fetch Console
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => console.log("Users from API:", data));
  }, []);

  // 7️⃣ Store Data in State
  useEffect(() => {
    setLoading(true);

    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setFilteredUsers(data);
        setLoading(false);
      });

  }, []);

  // 11️⃣ Search Filter
  useEffect(() => {

    const result = users.filter(user =>
      user.name.toLowerCase().includes(input.toLowerCase())
    );

    setFilteredUsers(result);

  }, [input, users]);

  // 8️⃣ Conditional Fetch
  useEffect(() => {

    if(fetchData){

      fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => console.log("Fetched after button click:", data));

    }

  }, [fetchData]);

  // 9️⃣ Timer with Cleanup
  useEffect(() => {

    const interval = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div style={{padding:"20px"}}>

      <h2>React useState & useEffect Tasks</h2>

      {/* Counter */}
      <h3>Counter: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increase</button>

      <hr/>

      {/* Input Field */}
      <input
        type="text"
        placeholder="Type to search users..."
        value={input}
        onChange={(e)=>setInput(e.target.value)}
      />

      <hr/>

      {/* Toggle */}
      <button onClick={()=>setShowText(!showText)}>
        Toggle Paragraph
      </button>

      {showText && <p>This paragraph can be toggled.</p>}

      <hr/>

      {/* Timer */}
      <h3>Timer: {timer} seconds</h3>

      <hr/>

      {/* Fetch Button */}
      <button onClick={()=>setFetchData(true)}>
        Fetch Data
      </button>

      <hr/>

      {/* Loading State */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {filteredUsers.map(user => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}

    </div>

  );
};

export default UsersList;