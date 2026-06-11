import React from "react";

const UserTable = React.memo(({ users, deleteUser }) => {
  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">
      <h3 className="text-xl font-bold p-6">User List</h3>

      <table className="w-full text-left">
        <thead className="bg-slate-100">
          <tr>
            <th className="p-4">Name</th>
            <th className="p-4">Email</th>
            <th className="p-4">Role</th>
            <th className="p-4">Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={index} className="border-t">
              <td className="p-4">{user.name}</td>
              <td className="p-4">{user.email}</td>
              <td className="p-4">
                <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full">
                  {user.role}
                </span>
              </td>
              <td className="p-4">
                <button
                  onClick={() => deleteUser(index)}
                  className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {users.length === 0 && (
            <tr>
              <td colSpan="4" className="p-6 text-center text-slate-500">
                No users available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
});

export default UserTable;