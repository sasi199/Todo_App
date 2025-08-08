import { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  Filter,
  Calendar,
  Star,
  Archive,
  Sun,
  Moon,
  MoreVertical
} from 'lucide-react';

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [darkMode, setDarkMode] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTodoCategory, setNewTodoCategory] = useState('personal');
  const [newTodoPriority, setNewTodoPriority] = useState('medium');
  const [newTodoDueDate, setNewTodoDueDate] = useState('');

  const categories = [
    { id: 'all', name: 'All', color: 'bg-gray-500' },
    { id: 'personal', name: 'Personal', color: 'bg-blue-500' },
    { id: 'work', name: 'Work', color: 'bg-green-500' },
    { id: 'shopping', name: 'Shopping', color: 'bg-purple-500' },
    { id: 'health', name: 'Health', color: 'bg-red-500' },
    { id: 'learning', name: 'Learning', color: 'bg-orange-500' }
  ];

  const priorities = [
    { id: 'low', name: 'Low', color: 'text-green-600', bg: 'bg-green-100' },
    { id: 'medium', name: 'Medium', color: 'text-yellow-600', bg: 'bg-yellow-100' },
    { id: 'high', name: 'High', color: 'text-red-600', bg: 'bg-red-100' }
  ];

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    const savedDarkMode = localStorage.getItem('darkMode');
    
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    } else {
      // Add some sample data
      const sampleTodos = [
        {
          id: Date.now() + 1,
          title: 'Complete project proposal',
          completed: false,
          category: 'work',
          priority: 'high',
          createdAt: new Date().toISOString(),
          dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0]
        },
        {
          id: Date.now() + 2,
          title: 'Buy groceries',
          completed: false,
          category: 'shopping',
          priority: 'medium',
          createdAt: new Date().toISOString(),
          dueDate: ''
        }
      ];
      setTodos(sampleTodos);
    }
    
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Save to localStorage whenever todos or darkMode changes
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  const addTodo = () => {
    if (!newTodo.trim()) return;

    const todo = {
      id: Date.now(),
      title: newTodo.trim(),
      completed: false,
      category: newTodoCategory,
      priority: newTodoPriority,
      createdAt: new Date().toISOString(),
      dueDate: newTodoDueDate
    };

    setTodos([todo, ...todos]);
    setNewTodo('');
    setNewTodoDueDate('');
    setShowAddForm(false);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const updateTodo = (id, updates) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, ...updates } : todo
    ));
  };

  const deleteAllCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || todo.category === selectedCategory;
    const matchesFilter = 
      filter === 'all' || 
      (filter === 'active' && !todo.completed) ||
      (filter === 'completed' && todo.completed);
    
    return matchesSearch && matchesCategory && matchesFilter;
  });

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  const TodoItem = ({ todo }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.title);
    const [editCategory, setEditCategory] = useState(todo.category);
    const [editPriority, setEditPriority] = useState(todo.priority);
    const [editDueDate, setEditDueDate] = useState(todo.dueDate || '');

    const handleSave = () => {
      if (!editText.trim()) return;
      updateTodo(todo.id, {
        title: editText.trim(),
        category: editCategory,
        priority: editPriority,
        dueDate: editDueDate
      });
      setIsEditing(false);
    };

    const handleCancel = () => {
      setEditText(todo.title);
      setEditCategory(todo.category);
      setEditPriority(todo.priority);
      setEditDueDate(todo.dueDate || '');
      setIsEditing(false);
    };

    const category = categories.find(c => c.id === todo.category);
    const priority = priorities.find(p => p.id === todo.priority);
    const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;

    return (
      <div className={`group relative p-4 rounded-lg border transition-all duration-200 hover:shadow-md ${
        darkMode 
          ? 'bg-gray-800 border-gray-700 hover:border-gray-600' 
          : 'bg-white border-gray-200 hover:border-gray-300'
      } ${todo.completed ? 'opacity-75' : ''}`}>
        
        {/* Priority indicator */}
        <div className={`absolute left-0 top-0 w-1 h-full rounded-l-lg ${
          todo.priority === 'high' ? 'bg-red-500' :
          todo.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
        }`} />

        <div className="flex items-start gap-3 ml-2">
          {/* Checkbox */}
          <button
            onClick={() => toggleTodo(todo.id)}
            className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
              todo.completed
                ? 'bg-blue-500 border-blue-500 text-white'
                : darkMode
                ? 'border-gray-600 hover:border-blue-400'
                : 'border-gray-300 hover:border-blue-500'
            }`}
          >
            {todo.completed && <Check size={12} />}
          </button>

          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className={`w-full px-3 py-2 rounded-md border focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300'
                  }`}
                  autoFocus
                />
                
                <div className="flex gap-2">
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    className={`px-2 py-1 rounded text-sm border ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300'
                    }`}
                  >
                    {categories.filter(c => c.id !== 'all').map(category => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>

                  <select
                    value={editPriority}
                    onChange={(e) => setEditPriority(e.target.value)}
                    className={`px-2 py-1 rounded text-sm border ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300'
                    }`}
                  >
                    {priorities.map(priority => (
                      <option key={priority.id} value={priority.id}>
                        {priority.name}
                      </option>
                    ))}
                  </select>

                  <input
                    type="date"
                    value={editDueDate}
                    onChange={(e) => setEditDueDate(e.target.value)}
                    className={`px-2 py-1 rounded text-sm border ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300'
                    }`}
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    className="px-3 py-1 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors text-sm"
                  >
                    <Check size={14} />
                  </button>
                  <button
                    onClick={handleCancel}
                    className="px-3 py-1 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors text-sm"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <span className={`${
                    todo.completed 
                      ? 'line-through text-gray-500' 
                      : darkMode ? 'text-gray-200' : 'text-gray-900'
                  } break-words`}>
                    {todo.title}
                  </span>
                  
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {!todo.completed && (
                      <button
                        onClick={() => setIsEditing(true)}
                        className={`p-1 rounded hover:bg-gray-100 ${darkMode ? 'hover:bg-gray-700' : ''}`}
                      >
                        <Edit3 size={14} />
                      </button>
                    )}
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className={`p-1 rounded hover:bg-gray-100 text-red-500 ${darkMode ? 'hover:bg-gray-700' : ''}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {/* Category badge */}
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white ${category?.color}`}>
                    {category?.name}
                  </span>

                  {/* Priority badge */}
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${priority?.color} ${priority?.bg}`}>
                    <Star size={10} className="mr-1" />
                    {priority?.name}
                  </span>

                  {/* Due date */}
                  {todo.dueDate && (
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                      isOverdue 
                        ? 'bg-red-100 text-red-800' 
                        : darkMode 
                        ? 'bg-gray-700 text-gray-300' 
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      <Calendar size={10} className="mr-1" />
                      {new Date(todo.dueDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${
      darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100'
    }`}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className={`rounded-xl shadow-lg mb-8 ${
          darkMode ? 'bg-gray-800' : 'bg-white'
        }`}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  My Tasks
                </h1>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {completedCount} of {totalCount} tasks completed
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`p-2 rounded-lg transition-colors ${
                    darkMode 
                      ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
                
                {completedCount > 0 && (
                  <button
                    onClick={deleteAllCompleted}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                  >
                    <Archive size={16} className="inline mr-1" />
                    Clear Completed
                  </button>
                )}
              </div>
            </div>

            {/* Progress bar */}
            <div className={`w-full bg-gray-200 rounded-full h-2 ${darkMode ? 'bg-gray-700' : ''}`}>
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className={`rounded-xl shadow-lg mb-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="p-6 space-y-4">
            {/* Search and Add */}
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search size={20} className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`} />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-colors ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                />
              </div>
              
              <button
                onClick={() => setShowAddForm(true)}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                <Plus size={20} className="inline mr-1" />
                Add Task
              </button>
            </div>

            {/* Add Task Form */}
            {showAddForm && (
              <div className={`p-4 border rounded-lg space-y-3 ${
                darkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-200 bg-gray-50'
              }`}>
                <input
                  type="text"
                  placeholder="Enter task title..."
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                  className={`w-full px-3 py-2 rounded-md border ${
                    darkMode 
                      ? 'bg-gray-800 border-gray-600 text-white' 
                      : 'bg-white border-gray-300'
                  } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  autoFocus
                />
                
                <div className="flex gap-3">
                  <select
                    value={newTodoCategory}
                    onChange={(e) => setNewTodoCategory(e.target.value)}
                    className={`px-3 py-2 rounded-md border ${
                      darkMode 
                        ? 'bg-gray-800 border-gray-600 text-white' 
                        : 'bg-white border-gray-300'
                    }`}
                  >
                    {categories.filter(c => c.id !== 'all').map(category => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>

                  <select
                    value={newTodoPriority}
                    onChange={(e) => setNewTodoPriority(e.target.value)}
                    className={`px-3 py-2 rounded-md border ${
                      darkMode 
                        ? 'bg-gray-800 border-gray-600 text-white' 
                        : 'bg-white border-gray-300'
                    }`}
                  >
                    {priorities.map(priority => (
                      <option key={priority.id} value={priority.id}>
                        {priority.name}
                      </option>
                    ))}
                  </select>

                  <input
                    type="date"
                    value={newTodoDueDate}
                    onChange={(e) => setNewTodoDueDate(e.target.value)}
                    className={`px-3 py-2 rounded-md border ${
                      darkMode 
                        ? 'bg-gray-800 border-gray-600 text-white' 
                        : 'bg-white border-gray-300'
                    }`}
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={addTodo}
                    disabled={!newTodo.trim()}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Add Task
                  </button>
                  <button
                    onClick={() => {
                      setShowAddForm(false);
                      setNewTodo('');
                      setNewTodoDueDate('');
                    }}
                    className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {/* Status filter */}
              <div className="flex rounded-lg overflow-hidden border border-gray-300">
                {['all', 'active', 'completed'].map((filterType) => (
                  <button
                    key={filterType}
                    onClick={() => setFilter(filterType)}
                    className={`px-4 py-2 text-sm font-medium capitalize transition-colors ${
                      filter === filterType
                        ? 'bg-blue-500 text-white'
                        : darkMode
                        ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {filterType}
                  </button>
                ))}
              </div>

              {/* Category filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className={`px-3 py-2 rounded-lg border text-sm ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-white border-gray-300'
                }`}
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Todo List */}
        <div className={`rounded-xl shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="p-6">
            {filteredTodos.length === 0 ? (
              <div className="text-center py-12">
                <div className={`text-6xl mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`}>
                  📝
                </div>
                <h3 className={`text-xl font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {searchTerm || selectedCategory !== 'all' || filter !== 'all'
                    ? 'No matching tasks found'
                    : 'No tasks yet'}
                </h3>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {searchTerm || selectedCategory !== 'all' || filter !== 'all'
                    ? 'Try adjusting your search or filters'
                    : 'Add your first task to get started!'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredTodos.map(todo => (
                  <TodoItem key={todo.id} todo={todo} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoApp;