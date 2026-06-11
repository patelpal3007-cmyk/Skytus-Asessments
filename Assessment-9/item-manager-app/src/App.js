import React, { useEffect, useState } from "react";
import "./App.css";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";

function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const savedItems = JSON.parse(localStorage.getItem("items"));

    if (savedItems) {
      setItems(savedItems);
    } else {
      setItems([
        { id: 1, name: "React Project", category: "Task", status: "Pending" },
        { id: 2, name: "Wireless Mouse", category: "Product", status: "Completed" },
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    setItems([...items, { id: Date.now(), ...item }]);
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateStatus = (id) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "Completed" ? "Pending" : "Completed",
            }
          : item
      )
    );
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Item Manager App</h1>
        <p className="subtitle">Manage Users, Products, or Tasks easily</p>

        <ItemForm addItem={addItem} />

        <ItemList
          items={items}
          deleteItem={deleteItem}
          updateStatus={updateStatus}
        />
      </div>
    </div>
  );
}

export default App;