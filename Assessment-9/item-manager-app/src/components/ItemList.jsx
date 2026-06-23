import ItemCard from './ItemCard'
import './ItemList.css'

export default function ItemList({ items, onEdit, onDelete }) {
  if (items.length === 0) {
    return (
      <div className="item-list">
        <div className="empty-state">
          <p>📝 No items yet</p>
          <p className="empty-state-hint">Add your first item using the form above</p>
        </div>
      </div>
    )
  }

  return (
    <div className="item-list">
      <div className="list-stats">
        <span className="stat">Total Items: <strong>{items.length}</strong></span>
        <span className="stat">High Priority: <strong>{items.filter(i => i.priority === 'high').length}</strong></span>
      </div>
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
