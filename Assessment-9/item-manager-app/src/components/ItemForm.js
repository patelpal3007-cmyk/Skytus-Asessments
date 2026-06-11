import React, { useRef, useState } from "react";
import Button from "./ReusableButton";
import Input from "./ReusableInput";

function ItemForm({ addItem }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Task");

  const noteRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "") {
      alert("Please enter item name");
      return;
    }

    addItem({
      name,
      category,
      status: "Pending",
      note: noteRef.current.value,
    });

    setName("");
    setCategory("Task");
    noteRef.current.value = "";
    noteRef.current.focus();
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>Add New Item</h2>

      <Input
        label="Item Name"
        type="text"
        value={name}
        placeholder="Enter item name"
        onChange={(e) => setName(e.target.value)}
      />

      <label>Category</label>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Task</option>
        <option>User</option>
        <option>Product</option>
      </select>

      <label>Note</label>
      <input
        ref={noteRef}
        type="text"
        placeholder="Uncontrolled input using useRef"
      />

      <Button text="Add Item" type="submit" />
    </form>
  );
}

export default ItemForm;