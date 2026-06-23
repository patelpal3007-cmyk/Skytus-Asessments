import { useState, useRef, useEffect } from 'react'
import Button from './Button'
import Input from './Input'
import './ItemForm.css'

export default function ItemForm({ onAddItem, editingItem, onUpdateItem, onCancelEdit }) {
  // Controlled inputs for form fields
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState({})

  // Uncontrolled input using useRef
  const priorityRef = useRef(null)

  // Reset form on mount and when editingItem changes
  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name)
      setDescription(editingItem.description)
      if (priorityRef.current) {
        priorityRef.current.value = editingItem.priority
      }
    } else {
      resetForm()
    }
  }, [editingItem])

  const resetForm = () => {
    setName('')
    setDescription('')
    setErrors({})
    if (priorityRef.current) {
      priorityRef.current.value = 'medium'
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!name.trim()) {
      newErrors.name = 'Name is required'
    } else if (name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters'
    }

    if (!description.trim()) {
      newErrors.description = 'Description is required'
    } else if (description.trim().length < 5) {
      newErrors.description = 'Description must be at least 5 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    const itemData = {
      name: name.trim(),
      description: description.trim(),
      priority: priorityRef.current?.value || 'medium'
    }

    if (editingItem) {
      onUpdateItem(itemData)
    } else {
      onAddItem(itemData)
    }

    resetForm()
  }

  const handleCancel = () => {
    resetForm()
    if (onCancelEdit) {
      onCancelEdit()
    }
  }

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <h3>{editingItem ? 'Edit Item' : 'Add New Item'}</h3>

      <Input
        label="Item Name"
        placeholder="Enter item name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
        required
      />

      <Input
        label="Description"
        placeholder="Enter item description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        error={errors.description}
        required
      />

      <div className="form-group">
        <label htmlFor="priority">
          Priority <span className="optional">(Uncontrolled Input)</span>
        </label>
        <select
          id="priority"
          ref={priorityRef}
          defaultValue="medium"
          className="priority-select"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <small className="form-hint">
          This input is uncontrolled using useRef - value is only accessed on form submission
        </small>
      </div>

      <div className="form-buttons">
        <Button type="submit" variant="primary">
          {editingItem ? 'Update Item' : 'Add Item'}
        </Button>
        {editingItem && (
          <Button type="button" variant="secondary" onClick={handleCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}
