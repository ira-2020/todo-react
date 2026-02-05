import { useState } from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onUpdate, onDelete, onEdit }) => {
  const [filter, setFilter] = useState('all'); // all, high, medium, low

  const filteredTodos = todos.filter(todo => {
    if (filter === 'all') return true;
    return (todo.priority || 'medium') === filter;
  });

  const priorityOrder = { high: 3, medium: 2, low: 1 };

  const sortedTodos = [...filteredTodos].sort((a, b) => {
    return priorityOrder[b.priority || 'medium'] - priorityOrder[a.priority || 'medium'];
  });

  return (
    <div className="todo-list">
      <div className="filter-buttons">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          전체
        </button>
        <button
          className={filter === 'high' ? 'active' : ''}
          onClick={() => setFilter('high')}
        >
          높음
        </button>
        <button
          className={filter === 'medium' ? 'active' : ''}
          onClick={() => setFilter('medium')}
        >
          보통
        </button>
        <button
          className={filter === 'low' ? 'active' : ''}
          onClick={() => setFilter('low')}
        >
          낮음
        </button>
      </div>

      {sortedTodos.length === 0 ? (
        <div className="empty-state">
          <p>할일이 없습니다.</p>
        </div>
      ) : (
        <div className="todo-items">
          {sortedTodos.map(todo => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onUpdate={onUpdate}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoList;
