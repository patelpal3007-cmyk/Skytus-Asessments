import React from "react";
import Button from "./ReusableButton";

function Item({ item, deleteItem, updateStatus }) {
  return (
    <div className={`item-card ${item.status === "Completed" ? "done" : ""}`}>
      <h3>{item.name}</h3>
      <p><b>Category:</b> {item.category}</p>
      <p><b>Status:</b> {item.status}</p>
      {item.note && <p><b>Note:</b> {item.note}</p>}

      <div className="actions">
        <Button
          text={item.status === "Completed" ? "Mark Pending" : "Complete"}
          onClick={() => updateStatus(item.id)}
        />

        <Button
          text="Delete"
          className="delete"
          onClick={() => deleteItem(item.id)}
        />
      </div>
    </div>
  );
}

export default Item;