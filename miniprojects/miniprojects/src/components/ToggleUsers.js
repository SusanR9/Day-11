import React, { useState } from "react";

function ToggleUsers() {

  const [users, setUsers] = useState([]);
  const [show, setShow] = useState(false);

  const fetchUsers = () => {

    if(!show){

      fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));

    }

    setShow(!show);

  };

  return (

    <div>

      <h2>Toggle Users</h2>

      <button onClick={fetchUsers}>
        {show ? "Hide Users" : "Show Users"}
      </button>

      {show && (
        <ul>
          {users.map(user => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}

    </div>

  );
}

export default ToggleUsers;