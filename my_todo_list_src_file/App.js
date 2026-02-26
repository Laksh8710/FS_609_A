import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTask, toggleStatus, deleteTask } from './features/todoSlice';

function App() {
  const [text, setText] = useState('');
  const todos = useSelector((state) => state.todos); // Grabs your list from Redux
  const dispatch = useDispatch(); // This is the "messenger" to update Redux

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTask(text)); // Sends "Add" message to Redux
      setText(''); // Clears the input box
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1 style={{ color: '#61dafb' }}>Redux To-Do List</h1>
      
      {/* Input Box */}
      <input 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="What's the plan for today?" 
        style={{ padding: '10px', width: '250px', borderRadius: '5px', border: '1px solid #ccc' }}
      />
      
      <button 
        onClick={handleAdd}
        style={{ padding: '10px 20px', marginLeft: '10px', cursor: 'pointer', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px' }}
      >
        Add Task
      </button>

      {/* The List of Tasks */}
      <div style={{ marginTop: '30px' }}>
        {todos.map((todo) => (
          <div key={todo.id} style={{ 
            background: '#f9f9f9', 
            padding: '10px', 
            margin: '10px auto', 
            maxWidth: '400px', 
            display: 'flex', 
            justifyContent: 'space-between',
            alignItems: 'center',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <span 
              onClick={() => dispatch(toggleStatus(todo.id))}
              style={{ 
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? 'gray' : 'black',
                cursor: 'pointer',
                fontSize: '18px',
                flex: 1,
                textAlign: 'left'
              }}
            >
              {todo.completed ? '✅ ' : '⭕ '} {todo.text}
            </span>
            
            <button 
              onClick={() => dispatch(deleteTask(todo.id))}
              style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer' }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;