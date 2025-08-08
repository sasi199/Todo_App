// components/AddTodoForm.jsx
import { useState } from 'react';
import { Plus } from 'lucide-react';

const AddTodoForm = ({ onAddTodo, showForm, onToggleForm }) => {
  const [newTodo, setNewTodo] = useState('');
  const [newPriority, setNewPriority] = useState('medium');
  const [newDueDate, setNewDueDate] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      await onAddTodo({
        title: newTodo.trim(),
        priority: newPriority,
        dueDate: newDueDate || null
      });
      
      // Reset form
      setNewTodo('');
      setNewDueDate('');
      setNewPriority('medium');
      onToggleForm(false);
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const handleCancel = () => {
    setNewTodo('');
    setNewDueDate('');
    setNewPriority('medium');
    onToggleForm(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSubmit(e);
    }
  };

  return (
    <div className="space-y-4">
      <button
        onClick={() => onToggleForm(!showForm)}
        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-200"
      >
        <Plus className="w-5 h-5" />
        <span>Add New Todo</span>
      </button>

      {showForm && (
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="What needs to be done?"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              autoFocus
            />
            
            <div className="flex flex-col md:flex-row gap-4">
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>

              <input
                type="date"
                value={newDueDate}
                onChange={(e) => setNewDueDate(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={!newTodo.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
              >
                Add Todo
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AddTodoForm;