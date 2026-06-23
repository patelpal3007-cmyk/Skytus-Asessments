# React Hooks CRUD Application - Implementation Guide

## Overview
This document explains how each mandatory feature has been implemented in the Item Manager App.

## 📌 Mandatory Features Implementation

### 1. React Hooks ✅

#### useState
Used for managing CRUD data and application state:

**File: `src/App.jsx`**
```javascript
const [items, setItems] = useState([])
const [editingItem, setEditingItem] = useState(null)
const [successMessage, setSuccessMessage] = useState('')
```

**Purpose:**
- `items`: Stores the list of all items in the application
- `editingItem`: Tracks which item is currently being edited
- `successMessage`: Manages success notification display

**File: `src/components/ItemForm.jsx`**
```javascript
const [name, setName] = useState('')
const [description, setDescription] = useState('')
const [errors, setErrors] = useState({})
```

**Purpose:**
- `name`, `description`: Controlled inputs for form fields
- `errors`: Validation error messages

---

#### useEffect
Handles lifecycle events and side effects:

**1. Initial Data Load (App.jsx)**
```javascript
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
}, [])  // Empty dependency array = runs only on mount
```

**Purpose:** Loads persisted data when component mounts

**2. Auto-Save to localStorage (App.jsx)**
```javascript
useEffect(() => {
  localStorage.setItem('items', JSON.stringify(items))
}, [items])  // Runs whenever items change
```

**Purpose:** Automatically persists item changes to localStorage

**3. Success Message Auto-Dismiss (App.jsx)**
```javascript
useEffect(() => {
  if (successMessage) {
    const timer = setTimeout(() => {
      setSuccessMessage('')
    }, 3000)
    return () => clearTimeout(timer)  // Cleanup function
  }
}, [successMessage])
```

**Purpose:** Clears success notification after 3 seconds with cleanup

**4. Form Reset on Edit Mode Change (ItemForm.jsx)**
```javascript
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
```

**Purpose:** Populates form when entering edit mode, resets when leaving

---

#### useRef
Implements uncontrolled input for priority field:

**File: `src/components/ItemForm.jsx`**
```javascript
const priorityRef = useRef(null)

// In JSX:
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

// Access on form submission:
const itemData = {
  name: name.trim(),
  description: description.trim(),
  priority: priorityRef.current?.value || 'medium'
}
```

**Purpose:**
- The priority field is **uncontrolled** - React doesn't manage its state
- Value is only read when form is submitted
- Uses `defaultValue` instead of `value`
- Accessed via `useRef` reference on demand

**Key Difference:**
- **Controlled inputs** (name, description): React state tracks value, re-renders on change
- **Uncontrolled input** (priority): DOM manages value, accessed via ref

---

### 2. Component Architecture ✅

#### Separate Component Structure

**Parent Component: `App.jsx`**
- Manages all application state
- Handles CRUD operations
- Passes data and handlers to children

**Form Component: `ItemForm.jsx`**
- Handles user input for add/edit operations
- Manages form validation
- Contains both controlled and uncontrolled inputs

**List Component: `ItemList.jsx`**
- Displays list statistics
- Maps items to ItemCard components
- Shows empty state when no items

**Item Component: `ItemCard.jsx`**
- Displays individual item information
- Provides edit/delete buttons
- Shows priority with color coding

**Reusable Components:**
- `Button.jsx`: Generic button with variants (primary, danger, secondary, success)
- `Input.jsx`: Generic input field with validation

#### Component Hierarchy
```
App (State Management)
├── ItemForm (Form Input)
│   ├── Input (Reusable)
│   └── Button (Reusable)
├── ItemList (List Container)
│   └── ItemCard (Individual Item) x N
│       ├── Button (Reusable)
│       └── Button (Reusable)
```

---

### 3. Lifting State Up ✅

All state management follows the "lift state up" pattern:

**State Location: App.jsx**
```javascript
const [items, setItems] = useState([])
const [editingItem, setEditingItem] = useState(null)
```

**Passing Handlers as Props:**

To ItemForm:
```javascript
<ItemForm
  onAddItem={handleAddItem}
  editingItem={editingItem}
  onUpdateItem={handleUpdateItem}
  onCancelEdit={handleCancelEdit}
/>
```

To ItemList:
```javascript
<ItemList
  items={items}
  onEdit={handleEditClick}
  onDelete={handleDeleteItem}
/>
```

**Flow:**
1. User interacts with form (ItemForm)
2. ItemForm calls `onAddItem` callback (passed from App)
3. App updates state and re-renders
4. Updated state flows down to ItemList via props
5. ItemList displays updated items

**Benefits:**
- Single source of truth for data
- Predictable state flow
- Easier debugging
- Prevents prop drilling issues through intermediate components

---

### 4. Controlled & Uncontrolled Components ✅

#### Controlled Components

**File: `src/components/ItemForm.jsx`**

Name Input (Controlled):
```javascript
const [name, setName] = useState('')

<Input
  label="Item Name"
  placeholder="Enter item name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  error={errors.name}
  required
/>
```

Description Input (Controlled):
```javascript
const [description, setDescription] = useState('')

<Input
  label="Description"
  placeholder="Enter item description"
  value={description}
  onChange={(e) => setDescription(e.target.value)}
  error={errors.description}
  required
/>
```

**Characteristics:**
- React state controls the input value
- `value` prop bound to state
- `onChange` updates state
- Every keystroke triggers re-render
- Enables real-time validation

#### Uncontrolled Component

**File: `src/components/ItemForm.jsx`**

Priority Select (Uncontrolled):
```javascript
const priorityRef = useRef(null)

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

// Value accessed on submission:
priority: priorityRef.current?.value || 'medium'
```

**Characteristics:**
- DOM controls the input value
- `defaultValue` sets initial value (not `value`)
- No `onChange` handler
- Accessed via `useRef` when needed
- Better for large forms or simple cases

**When to Use:**
- **Controlled**: Form validation, dynamic updates, dependent fields
- **Uncontrolled**: File inputs, simple selections, performance optimization

---

### 5. Lifecycle (Hooks Way) ✅

#### Component Mount
```javascript
useEffect(() => {
  console.log('Component mounted')
  // Load initial data
  const savedItems = localStorage.getItem('items')
  if (savedItems) {
    setItems(JSON.parse(savedItems))
  }
}, [])  // Empty dependency array = runs once on mount
```

#### Component Update
```javascript
// Run when items change
useEffect(() => {
  localStorage.setItem('items', JSON.stringify(items))
}, [items])

// Run when form mode changes
useEffect(() => {
  if (editingItem) {
    // Populate form for editing
  } else {
    // Reset form
  }
}, [editingItem])
```

#### Component Cleanup
```javascript
useEffect(() => {
  if (successMessage) {
    const timer = setTimeout(() => {
      setSuccessMessage('')
    }, 3000)
    
    // Cleanup function runs before effect re-runs or component unmounts
    return () => clearTimeout(timer)
  }
}, [successMessage])
```

**Lifecycle Mapping:**

| Hooks Method | Class Method | Use Case |
|---|---|---|
| `useEffect(fn, [])` | `componentDidMount` | Initial setup |
| `useEffect(fn, [deps])` | `componentDidUpdate` | React to changes |
| `return () => {}` in useEffect | `componentWillUnmount` | Cleanup |

---

## 🔄 CRUD Operations

### Create
```javascript
const handleAddItem = (itemData) => {
  const newItem = {
    id: generateId(),
    ...itemData,
    createdAt: new Date().toISOString()
  }
  setItems([newItem, ...items])
  setSuccessMessage('✓ Item added successfully!')
}
```

### Read
```javascript
// Items stored in state
const [items, setItems] = useState([])
// Displayed via ItemList component
<ItemList items={items} onEdit={handleEditClick} onDelete={handleDeleteItem} />
```

### Update
```javascript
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
```

### Delete
```javascript
const handleDeleteItem = (id) => {
  if (window.confirm('Are you sure you want to delete this item?')) {
    setItems(items.filter((item) => item.id !== id))
    setSuccessMessage('✓ Item deleted successfully!')
  }
}
```

---

## 📊 Data Flow Diagram

```
User Interaction
       ↓
  Component Event Handler
       ↓
  Callback Function (e.g., handleAddItem)
       ↓
  Update State (setItems)
       ↓
  Component Re-render with new data
       ↓
  Props updated in child components
       ↓
  Children re-render with new data
       ↓
  useEffect detects change
       ↓
  Auto-save to localStorage
```

---

## 🎯 Key Concepts Summary

✅ **useState** - Functional component state management
✅ **useEffect** - Side effects and lifecycle management
✅ **useRef** - Direct DOM access and uncontrolled components
✅ **Props Drilling** - Data passed through component hierarchy
✅ **Callbacks** - Child components communicate with parent
✅ **Validation** - Client-side form validation
✅ **Persistence** - localStorage integration
✅ **Responsive Design** - Mobile-friendly layouts

---

## 🚀 Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

---

## 📚 Further Learning

- React Hooks Official Docs: https://react.dev/reference/react
- Rules of Hooks: https://react.dev/warnings/invalid-hook-call-warning
- Complete React Course Concepts Used:
  - Function Components vs Class Components
  - Hooks Pattern vs Class Lifecycle
  - State Management with useState
  - Side Effects with useEffect
  - Refs with useRef
  - Component Composition
  - Props and Callback Functions

---

**Happy Coding! 🎉**
