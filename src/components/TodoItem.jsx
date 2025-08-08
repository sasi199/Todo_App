// components/TodoItem.jsx
import { useState } from 'react';
import { Check, Edit3, Trash2, Calendar, Clock } from 'lucide-react';
import { updateTodo, deleteTodo } from '../services/todoService';

const TodoItem = ({ todo, onTodoUpdated, onTodoDeleted }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);

  const handleCheckboxChange = async () => {
    try {
      const updatedTodo = await updateTodo(todo._id, { completed: !todo.completed });
      onTodoUpdated(updatedTodo);
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditText(todo.title);
  };

  const handleSave = async () => {
    if (!editText.trim()) return;
    try {
      const updatedTodo = await updateTodo(todo._id, { title: editText.trim() });
      onTodoUpdated(updatedTodo);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditText(todo.title);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      try {
        await deleteTodo(todo._id);
        onTodoDeleted(todo._id);
      } catch (error) {
        console.error('Error deleting todo:', error);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const getPriorityColor = (priority) => {
    const priorityColors = {
      high: 'text-red-500 bg-red-50 border-red-200',
      medium: 'text-yellow-600 bg-yellow-50 border-yellow-200',
      low: 'text-green-600 bg-green-50 border-green-200'
    };
    return priorityColors[priority] || 'text-gray-600 bg-gray-50 border-gray-200';
  };

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;

  return (
    <div className={`group p-4 border rounded-lg transition-all duration-200 hover:shadow-md ${
      todo.completed 
        ? 'bg-gray-50 border-gray-200' 
        : isOverdue 
          ? 'bg-red-50 border-red-200' 
          : 'bg-white border-gray-200 hover:border-blue-300'
    }`}>
      <div className="flex items-start space-x-3">
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleCheckboxChange}
            className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 focus:ring-2"
          />
          <span className="ml-2 w-5 h-5 flex items-center justify-center">
            {todo.completed && <Check className="w-4 h-4 text-blue-600" />}
          </span>
        </label>

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-2">
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={handleKeyPress}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <div className="flex space-x-2">
                <button
                  onClick={handleSave}
                  disabled={!editText.trim()}
                  className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700 transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center space-x-2 flex-wrap">
                <span
                  className={`text-lg ${
                    todo.completed 
                      ? 'line-through text-gray-400' 
                      : 'text-gray-800'
                  }`}
                >
                  {todo.title}
                </span>
                <span className={`px-2 py-1 text-xs rounded-full border ${getPriorityColor(todo.priority)}`}>
                  {todo.priority}
                </span>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                {todo.dueDate && (
                  <div className={`flex items-center space-x-1 ${isOverdue ? 'text-red-600' : ''}`}>
                    <Calendar className="w-4 h-4" />
                    <span>
                      {new Date(todo.dueDate).toLocaleDateString()}
                      {isOverdue && ' (Overdue)'}
                    </span>
                  </div>
                )}
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{new Date(todo.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {!isEditing && (
          <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={handleEdit}
              disabled={todo.completed}
              className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              title="Edit todo"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-all duration-200"
              title="Delete todo"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoItem;