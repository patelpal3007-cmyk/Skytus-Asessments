import Button from './Button'
import './ItemCard.css'

export default function ItemCard({ item, onEdit, onDelete }) {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#d32f2f'
      case 'medium':
        return '#f57c00'
      case 'low':
        return '#388e3c'
      default:
        return '#999'
    }
  }

  return (
    <div className="item-card">
      <div className="item-header">
        <div className="item-title-section">
          <h4 className="item-name">{item.name}</h4>
          <span
            className="priority-badge"
            style={{ backgroundColor: getPriorityColor(item.priority) }}
          >
            {item.priority.toUpperCase()}
          </span>
        </div>
        <time className="item-date">
          {new Date(item.createdAt).toLocaleDateString()}
        </time>
      </div>

      <p className="item-description">{item.description}</p>

      <div className="item-footer">
        <span className="item-id">ID: {item.id}</span>
        <div className="item-actions">
          <Button
            variant="secondary"
            size="small"
            onClick={() => onEdit(item)}
          >
            Edit
          </Button>
          <Button
            variant="danger"
            size="small"
            onClick={() => onDelete(item.id)}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  )
}
