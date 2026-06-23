import { useState, useEffect } from 'react'
import ItemForm from './components/ItemForm'
import ItemList from './components/ItemList'
import './App.css'

export default function App() {
  // State management using useState - mandatory feature
  const [items, setItems] = useState([])
  const [editingItem, setEditingItem] = useState(null)
  const [successMessage, setSuccessMessage] = useState('')

  // useEffect for initial data load - mandatory feature
  useEffect(() => {
    // Load items from localStorage if available
    const savedItems = localStorage.getItem('items')
    if (savedItems) {
      try {
        setItems(JSON.parse(savedItems))
      } catch (error) {
        console.error('Error loading items from localStorage:', error)
      }
    }
  }, [])

  // useEffect to save items to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items))
  }, [items])

  // useEffect to clear success message after 3 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage('')
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [successMessage])

  // Generate unique ID
  const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  // CREATE: Add new item
  const handleAddItem = (itemData) => {
    const newItem = {
      id: generateId(),
      ...itemData,
      createdAt: new Date().toISOString()
    }
    setItems([newItem, ...items])
    setSuccessMessage('✓ Item added successfully!')
  }

  // READ: Items are stored in state
  // (ItemList component handles displaying them)

  // UPDATE: Edit existing item
  const handleUpdateItem = (updatedData) => {
    setItems(
      items.map((item) =>
        item.id === editingItem.id
          ? { ...item, ...updatedData }
          : item
      )
    )
    setEditingItem(null)
    setSuccessMessage('✓ Item updated successfully!')
  }

  // DELETE: Remove item
  const handleDeleteItem = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setItems(items.filter((item) => item.id !== id))
      setSuccessMessage('✓ Item deleted successfully!')
    }
  }

  // Handle edit button click
  const handleEditClick = (item) => {
    setEditingItem(item)
  }

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingItem(null)
  }

  return (
    <div className="container">
      <header className="header">
        <h1>📦 Item Manager</h1>
        <p>React Hooks CRUD Application</p>
      </header>

      <div className="content">
        {successMessage && (
          <div className="success-message">
            {successMessage}
          </div>
        )}

        <section className="form-section">
          <div className="form-title">
            {editingItem ? '✏️ Edit Item' : '➕ Add New Item'}
          </div>
          <ItemForm
            onAddItem={handleAddItem}
            editingItem={editingItem}
            onUpdateItem={handleUpdateItem}
            onCancelEdit={handleCancelEdit}
          />
        </section>

        <section className="list-section">
          <div className="list-title">📋 Items List</div>
          <ItemList
            items={items}
            onEdit={handleEditClick}
            onDelete={handleDeleteItem}
          />
        </section>
      </div>
    </div>
  )
}
