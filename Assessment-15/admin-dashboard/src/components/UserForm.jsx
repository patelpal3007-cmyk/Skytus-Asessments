import React from "react";
import { useForm } from "react-hook-form";

const UserForm = React.memo(({ addUser }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const submitForm = (data) => {
    addUser(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(submitForm)}
      className="bg-white p-6 rounded-2xl shadow mb-6"
    >
      <h3 className="text-xl font-bold mb-4">Add New User</h3>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <input
            {...register("name", { required: "Name is required" })}
            placeholder="Enter name"
            className="w-full border p-3 rounded-xl"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        <div>
          <input
            {...register("email", { required: "Email is required" })}
            placeholder="Enter email"
            className="w-full border p-3 rounded-xl"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        <div>
          <select
            {...register("role", { required: "Role is required" })}
            className="w-full border p-3 rounded-xl"
          >
            <option value="">Select Role</option>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="User">User</option>
          </select>
          {errors.role && (
            <p className="text-red-500 text-sm">{errors.role.message}</p>
          )}
        </div>

        <button className="bg-cyan-500 text-white rounded-xl font-semibold hover:bg-cyan-600">
          Add User
        </button>
      </div>
    </form>
  );
});

export default UserForm;