
import { useState } from "react";
import {
  FaSearch,
  FaEdit,
  FaTrash,
  FaUserPlus,
} from "react-icons/fa";

import "./AdminUsers.css";

const AdminUsers = () => {
  const [search, setSearch] = useState("");

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      phone: "9876543210",
      role: "Customer",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Patil",
      email: "priya@gmail.com",
      phone: "9876501234",
      role: "Customer",
      status: "Active",
    },
    {
      id: 3,
      name: "Amit Kumar",
      email: "amit@gmail.com",
      phone: "9988776655",
      role: "Restaurant",
      status: "Active",
    },
    {
      id: 4,
      name: "Sneha Joshi",
      email: "sneha@gmail.com",
      phone: "9876123456",
      role: "Delivery",
      status: "Inactive",
    },
  ]);

  const deleteUser = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (confirmDelete) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-users-page">

      {/* Header */}

      <div className="admin-users-header">

        <div>
          <h1>Manage Users</h1>

          <p>
            Manage customers, restaurants and delivery
            partners.
          </p>
        </div>

        <button className="add-user-button">
          <FaUserPlus />
          Add User
        </button>

      </div>


      {/* Statistics */}

      <div className="users-statistics">

        <div className="user-stat-card">
          <span>Total Users</span>
          <h2>{users.length}</h2>
        </div>

        <div className="user-stat-card">
          <span>Active Users</span>
          <h2>
            {users.filter(
              (user) => user.status === "Active"
            ).length}
          </h2>
        </div>

        <div className="user-stat-card">
          <span>Customers</span>
          <h2>
            {users.filter(
              (user) => user.role === "Customer"
            ).length}
          </h2>
        </div>

        <div className="user-stat-card">
          <span>Delivery Partners</span>
          <h2>
            {users.filter(
              (user) => user.role === "Delivery"
            ).length}
          </h2>
        </div>

      </div>


      {/* Search */}

      <div className="users-search">

        <FaSearch />

        <input
          type="text"
          placeholder="Search by name, email or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>


      {/* Users Table */}

      <div className="users-table-card">

        <div className="users-table-wrapper">

          <table>

            <thead>

              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredUsers.length > 0 ? (

                filteredUsers.map((user) => (

                  <tr key={user.id}>

                    <td>
                      #{user.id}
                    </td>

                    <td>
                      <strong>
                        {user.name}
                      </strong>
                    </td>

                    <td>
                      {user.email}
                    </td>

                    <td>
                      {user.phone}
                    </td>

                    <td>

                      <span
                        className={`user-role ${user.role.toLowerCase()}`}
                      >
                        {user.role}
                      </span>

                    </td>

                    <td>

                      <span
                        className={`user-status ${user.status.toLowerCase()}`}
                      >
                        {user.status}
                      </span>

                    </td>

                    <td>

                      <div className="user-actions">

                        <button
                          className="edit-user"
                          title="Edit User"
                        >
                          <FaEdit />
                        </button>

                        <button
                          className="delete-user"
                          title="Delete User"
                          onClick={() =>
                            deleteUser(user.id)
                          }
                        >
                          <FaTrash />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="7"
                    className="no-users"
                  >
                    No users found.
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default AdminUsers;

