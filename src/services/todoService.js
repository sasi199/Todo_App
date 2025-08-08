import api from './api';

export const getTodos = async () => {
  try {
    const response = await api.get('/todos');
    return response.data;
  } catch (error) {
    console.error('Error fetching todos:', error);
    throw error;
  }
};

export const createTodo = async (title) => {
  try {
    const response = await api.post('/todos', {
      title,
     
    });
    return response.data;
  } catch (error) {
    console.error('Error creating todo:', error);
    throw error;
  }
};

export const updateTodo = async (id, updates) => {
  try {
    const response = await api.put(`/todos/${id}`, updates);
    return response.data;
  } catch (error) {
    console.error('Error updating todo:', error);
    throw error;
  }
};

export const deleteTodo = async (id) => {
  try {
    await api.delete(`/todos/${id}`);
    return true;
  } catch (error) {
    console.error('Error deleting todo:', error);
    throw error;
  }
};

export const deleteCompletedTodos = async () => {
  try {
    await api.delete('/todos');
    return true;
  } catch (error) {
    console.error('Error deleting completed todos:', error);
    throw error;
  }
};