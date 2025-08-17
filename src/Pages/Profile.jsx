import React, { useEffect, useState } from 'react';

export default function Profile() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:8086/api/userDetails');
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  useEffect(() => {
    fetchUsers(); 
  }, []);

  return (
    <div style={{ padding: '20px', marginTop: '300px' }}>
 
      <h2>Registered Users</h2>
      <ul>
        {users.length > 0 ? (
          users.map(user => (
            <div style={{height: '100px', border:'2px solid black' }}>
                <ul> <li>Name:{user.email}</li>
            <li>contact:{user.contact}</li>
           <li>address:{user.address}</li>
           </ul>
           
            </div>
          ))
        ) : (
          <li>No users found</li>
        )}
      </ul>
    </div>
  );
}
