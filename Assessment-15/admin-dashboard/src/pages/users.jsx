import React, { useCallback, useState } from "react";
import UserForm from "../components/UserForm";
import UserTable from "../components/UserTable";

function Users() {
  const [users, setUsers] = useState([
    {
      name: "Patel Pal",
      email: "patel@example.com",
      role: "Admin",
    },
    {
      name: "Rahul Sharma",
      email: "rahul@example.com",
      role: "Manager",
    },
  ]);

  const addUser = useCallback((user) => {
    setUsers((prevUsers) => [...prevUsers, user]);
  }, []);

  const deleteUser = useCallback((index) => {
    setUsers((prevUsers) => prevUsers.filter((_, i) => i !== index));
  }, []);

  return (
    <div>
      <UserForm addUser={addUser} />
      <UserTable users={users} deleteUser={deleteUser} />
    </div>
  );
}

export default Users;