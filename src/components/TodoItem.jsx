const TodoItem = ({ todo, onUpdate, onDelete, onEdit }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ff4444';
      case 'medium':
        return '#ffaa00';
      case 'low':
        return '#00aa00';
      default:
        return '#888';
    }
  };

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'high':
        return '높음';
      case 'medium':
        return '보통';
      case 'low':
        return '낮음';
      default:
        return '보통';
    }
  };

  return (
    <div className="todo-item">
      <div className="todo-content">
        <div className="todo-header">
          <h3 className="todo-title">{todo.title}</h3>
          <span
            className="priority-badge"
            style={{ backgroundColor: getPriorityColor(todo.priority) }}
          >
            {getPriorityText(todo.priority)}
          </span>
        </div>
        
        {todo.description && (
          <p className="todo-description">{todo.description}</p>
        )}
        
        <div className="todo-meta">
          {todo.dueDate && (
            <span className="due-date">
              📅 {formatDate(todo.dueDate)}
            </span>
          )}
        </div>
      </div>
      
      <div className="todo-actions">
        <button
          className="btn-edit"
          onClick={() => onEdit(todo)}
          title="수정"
        >
          ✏️
        </button>
        <button
          className="btn-delete"
          onClick={() => onDelete(todo._id)}
          title="삭제"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
