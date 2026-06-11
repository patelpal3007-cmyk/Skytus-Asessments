import { useDashboard } from "../context/DashboardContext";

const Users = () => {
  const { dashboardData } = useDashboard();

  return (
    <section>
      <h2 className="page-title">Users</h2>

      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>City</th>
            </tr>
          </thead>

          <tbody>
            {dashboardData.users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>
                  {user.name.firstname} {user.name.lastname}
                </td>
                <td>{user.email}</td>
                <td>{user.address.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Users;