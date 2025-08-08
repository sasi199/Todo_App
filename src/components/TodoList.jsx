// components/TodoList.jsx
import { Filter, Star } from 'lucide-react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onTodoUpdated, onTodoDeleted, searchTerm, filter }) => {
  const EmptyState = () => {
    if (searchTerm || filter !== 'all') {
      return (
        <div className="text-center py-8">
          <div className="text-gray-500">
            <Filter className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No todos match your current filter or search.</p>
            <p className="text-sm mt-2">Try adjusting your filters or search term.</p>
          </div>
        </div>
      );
    }

    return (
      <div className="text-center py-8">
        <div className="text-gray-500">
          <Star className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p className="text-lg font-medium mb-2">No todos yet</p>
          <p>Add your first task to get started on your productivity journey!</p>
        </div>
      </div>
    );
  };

  if (todos?.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-3">
      {todos?.map(todo => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onTodoUpdated={onTodoUpdated}
          onTodoDeleted={onTodoDeleted}
        />
      ))}
    </div>
  );
};

export default TodoList;