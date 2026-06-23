# Item Manager App - CRUD Application with React Hooks

A fully functional React CRUD (Create, Read, Update, Delete) application demonstrating modern React best practices with Hooks, component architecture, and state management.

## ✨ Features

### 🔹 React Hooks Implementation
- **useState**: Manages CRUD data, UI state, and success messages
- **useEffect**: Handles initial data load from localStorage, auto-saves items, and clears success notifications
- **useRef**: Implements uncontrolled input for the priority select field

### 🔹 Component Architecture
- **App.jsx**: Parent component managing global state and CRUD operations
- **ItemForm.jsx**: Form component with controlled inputs and uncontrolled priority field
- **ItemList.jsx**: Container displaying list statistics and items
- **ItemCard.jsx**: Individual item display with edit/delete actions
- **Button.jsx**: Reusable button component with variants (primary, danger, secondary, success, outline)
- **Input.jsx**: Reusable input component with validation and error handling

### 🔹 State Management & Lifting Up
- All items data stored in parent component (App.jsx)
- CRUD handlers passed as props to child components
- Bidirectional data flow through props and callbacks

### 🔹 Controlled & Uncontrolled Components
- **Controlled**: Name and Description inputs use React state
- **Uncontrolled**: Priority select uses useRef (value accessed only on form submission)

### 🔹 Lifecycle Management with Hooks
- Initial data load on component mount
- Auto-save to localStorage when items change
- Success message auto-dismiss after 3 seconds
- Effect cleanup with cleanup functions

## 📋 Project Structure

```
item-manager-app/
├── src/
│   ├── components/
│   │   ├── Button.jsx          # Reusable button component
│   │   ├── Button.css
│   │   ├── Input.jsx           # Reusable input component
│   │   ├── Input.css
│   │   ├── ItemForm.jsx        # Form for add/edit items
│   │   ├── ItemForm.css
│   │   ├── ItemList.jsx        # List container
│   │   ├── ItemList.css
│   │   ├── ItemCard.jsx        # Individual item card
│   │   └── ItemCard.css
│   ├── App.jsx                 # Main component with state
│   ├── App.css
│   ├── main.jsx                # Entry point
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd item-manager-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open in your browser at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Linting

```bash
npm run lint
```

## 🎯 How to Use

### Adding Items
1. Fill in the "Item Name" field (controlled input)
2. Enter the "Description" (controlled input)
3. Select a "Priority" from dropdown (uncontrolled input using useRef)
4. Click "Add Item" button

### Editing Items
1. Click the "Edit" button on any item card
2. The form will populate with the item's current data
3. Modify the fields as needed
4. Click "Update Item" or "Cancel"

### Deleting Items
1. Click the "Delete" button on any item card
2. Confirm the deletion in the dialog

### Data Persistence
- All items are automatically saved to the browser's localStorage
- Items persist even after closing the browser

## 🎓 Learning Concepts

### React Hooks Demonstrated

#### useState
```javascript
const [items, setItems] = useState([])
const [editingItem, setEditingItem] = useState(null)
const [successMessage, setSuccessMessage] = useState('')
```
Used for managing:
- List of items for CRUD operations
- Currently editing item
- Success message visibility

#### useEffect
```javascript
// Load initial data
useEffect(() => {
  const savedItems = localStorage.getItem('items')
  if (savedItems) setItems(JSON.parse(savedItems))
}, [])

// Auto-save to localStorage
useEffect(() => {
  localStorage.setItem('items', JSON.stringify(items))
}, [items])

// Auto-dismiss messages
useEffect(() => {
  if (successMessage) {
    const timer = setTimeout(() => setSuccessMessage(''), 3000)
    return () => clearTimeout(timer)
  }
}, [successMessage])
```
Used for:
- Component lifecycle events
- Side effects like localStorage operations
- Cleanup functions

#### useRef
```javascript
const priorityRef = useRef(null)

// Accessed on form submission
const priority = priorityRef.current?.value || 'medium'
```
Used for:
- Uncontrolled input access
- Bypass React's controlled component pattern when needed

### Component Composition
- Small, reusable components (Button, Input)
- Clear separation of concerns
- Props for communication between components
- Callback functions for state updates

## 🎨 Component Features

### Button Component
- Variants: primary, danger, secondary, success, outline
- Sizes: small, medium, large
- Disabled state support
- Smooth hover/click animations

### Input Component
- Label support
- Error message display
- Validation state styling
- Forward ref support for uncontrolled usage
- Accessibility features

### ItemCard Component
- Priority color coding
- Creation date display
- Edit/Delete action buttons
- Responsive design

## 📱 Responsive Design
- Mobile-friendly layouts
- Flexible grid and flex layouts
- Touch-friendly button sizes
- Optimized spacing for small screens

## 🔒 Form Validation
- Name: Required, minimum 2 characters
- Description: Required, minimum 5 characters
- Real-time error messages
- Visual error indicators

## 💾 Local Storage
- Automatic persistence of items
- Survives browser refresh
- JSON serialization/deserialization
- Error handling for corrupted data

## 🌟 Key Takeaways

✅ **useState** for state management in functional components
✅ **useEffect** for side effects and lifecycle management
✅ **useRef** for uncontrolled components and DOM access
✅ **Props drilling** for component communication
✅ **Callback functions** for state updates from child components
✅ **Separation of concerns** with reusable components
✅ **Local storage integration** for data persistence
✅ **Form validation** with error handling
✅ **Responsive design** principles

## 📝 Notes

- This application uses Vite for fast development and build
- ESLint configured with React Hooks best practices
- No external UI libraries used - pure CSS styling
- localStorage is used instead of a backend API for simplicity

## 🚀 Future Enhancements

- Add filtering/sorting capabilities
- Implement categories for items
- Add due dates to items
- Export/import functionality
- Dark mode support
- Search functionality
- Undo/Redo operations

---

**Created as a learning exercise for React Hooks and CRUD operations**
