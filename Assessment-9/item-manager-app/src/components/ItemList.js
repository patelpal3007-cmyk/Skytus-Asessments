import React from "react";
import Item from "./Items";

function ItemList({ items, deleteItem, updateStatus }) {
  return (
    <div className="list-section">
      <h2>Item List</h2>

      {items.length === 0 ? (
        <p className="empty">No items available</p>
      ) : (
        <div className="grid">
          {items.map((item) => (
            <Item
              key={item.id}
              item={item}
              deleteItem={deleteItem}
              updateStatus={updateStatus}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ItemList;