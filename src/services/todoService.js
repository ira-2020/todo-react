const API_BASE_URL = 'http://localhost:5000/api';

// 응답이 JSON인지 확인하고 파싱
const parseJSON = async (response) => {
  const contentType = response.headers.get('content-type');
  
  if (!contentType || !contentType.includes('application/json')) {
    const text = await response.text();
    console.error('JSON이 아닌 응답:', text.substring(0, 200));
    
    if (response.status === 404) {
      throw new Error('API 서버를 찾을 수 없습니다. 백엔드 서버가 실행 중인지 확인해주세요.');
    }
    
    throw new Error('서버가 JSON 형식이 아닌 응답을 반환했습니다. 백엔드 서버 상태를 확인해주세요.');
  }
  
  return response.json();
};

// 할일 전체 조회
export const getTodos = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos`);
    const data = await parseJSON(response);
    
    if (!response.ok) {
      throw new Error(data.message || '할일 조회에 실패했습니다.');
    }
    
    return data.data;
  } catch (error) {
    console.error('할일 조회 오류:', error);
    
    // 네트워크 에러 처리
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('백엔드 서버에 연결할 수 없습니다. 서버가 http://localhost:5000에서 실행 중인지 확인해주세요.');
    }
    
    throw error;
  }
};

// 특정 할일 조회
export const getTodo = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`);
    const data = await parseJSON(response);
    
    if (!response.ok) {
      throw new Error(data.message || '할일 조회에 실패했습니다.');
    }
    
    return data.data;
  } catch (error) {
    console.error('할일 조회 오류:', error);
    throw error;
  }
};

// 할일 생성
export const createTodo = async (todoData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todoData),
    });
    
    const data = await parseJSON(response);
    
    if (!response.ok) {
      throw new Error(data.message || '할일 생성에 실패했습니다.');
    }
    
    return data.data;
  } catch (error) {
    console.error('할일 생성 오류:', error);
    throw error;
  }
};

// 할일 수정
export const updateTodo = async (id, todoData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(todoData),
    });
    
    const data = await parseJSON(response);
    
    if (!response.ok) {
      throw new Error(data.message || '할일 수정에 실패했습니다.');
    }
    
    return data.data;
  } catch (error) {
    console.error('할일 수정 오류:', error);
    throw error;
  }
};

// 할일 삭제
export const deleteTodo = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'DELETE',
    });
    
    const data = await parseJSON(response);
    
    if (!response.ok) {
      throw new Error(data.message || '할일 삭제에 실패했습니다.');
    }
    
    return data.data;
  } catch (error) {
    console.error('할일 삭제 오류:', error);
    throw error;
  }
};
