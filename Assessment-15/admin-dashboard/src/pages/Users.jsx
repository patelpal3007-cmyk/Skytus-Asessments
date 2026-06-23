import React, { useContext } from 'react';
import { DashboardContext } from '../context/DashboardContext';

const Users = () => {
  const { users, deleteUser } = useContext(DashboardContext);

  return (
    <div className="users">
      <h2>Users</h2>
      <div className="users-list">
        {users.length === 0 ? (
          <p>No users yet</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <button onClick={() => deleteUser(user.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Users;
