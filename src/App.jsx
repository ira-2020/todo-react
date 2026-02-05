import { useState, useEffect } from 'react';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import { getTodos, createTodo, updateTodo, deleteTodo } from './services/todoService';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  // 할일 목록 불러오기
  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message || '할일을 불러오는데 실패했습니다.');
      console.error('할일 불러오기 오류:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // 할일 추가
  const handleCreate = async (todoData) => {
    try {
      await createTodo(todoData);
      await fetchTodos();
      setShowForm(false);
      alert('할일이 추가되었습니다.');
    } catch (err) {
      alert(err.message || '할일 추가에 실패했습니다.');
    }
  };

  // 할일 수정
  const handleUpdate = async (id, todoData) => {
    try {
      await updateTodo(id, todoData);
      await fetchTodos();
      setEditingTodo(null);
      alert('할일이 수정되었습니다.');
    } catch (err) {
      alert(err.message || '할일 수정에 실패했습니다.');
    }
  };

  // 할일 삭제
  const handleDelete = async (id) => {
    if (!window.confirm('정말 삭제하시겠습니까?')) {
      return;
    }

    try {
      await deleteTodo(id);
      await fetchTodos();
      alert('할일이 삭제되었습니다.');
    } catch (err) {
      alert(err.message || '할일 삭제에 실패했습니다.');
    }
  };

  // 할일 수정 모드 시작
  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setShowForm(true);
  };

  // 폼 취소
  const handleCancel = () => {
    setShowForm(false);
    setEditingTodo(null);
  };

  // 폼 제출
  const handleSubmit = (todoData) => {
    if (editingTodo) {
      handleUpdate(editingTodo._id, todoData);
    } else {
      handleCreate(todoData);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 할일 관리 앱</h1>
        <button
          className="btn-add"
          onClick={() => {
            setEditingTodo(null);
            setShowForm(!showForm);
          }}
        >
          {showForm ? '목록 보기' : '+ 새 할일 추가'}
        </button>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-message">
            <p>⚠️ {error}</p>
            <button onClick={fetchTodos}>다시 시도</button>
          </div>
        )}

        {showForm ? (
          <TodoForm
            todo={editingTodo}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        ) : (
          <>
            {loading ? (
              <div className="loading">로딩 중...</div>
            ) : (
              <TodoList
                todos={todos}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
