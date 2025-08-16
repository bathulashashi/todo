import { useState } from "react";
import Header from "./components/Header.jsx";
import ToDoList from "./components/ToDoList.jsx";

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  const addTask = () => {
    if (!task) return;
    setTodos([...todos, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  const deleteTask = (id) => setTodos(todos.filter((t) => t.id !== id));
  const toggleComplete = (id) => setTodos(
    todos.map(t => t.id === id ? {...t, completed: !t.completed} : t)
  );
  const editTask = (id, newText) => setTodos(
    todos.map(t => t.id === id ? {...t, text: newText} : t)
  );

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-6">
      <Header />
      <div className="flex gap-2 mt-4">
        <input
          type="text"
          value={task}
          onChange={e => setTask(e.target.value)}
          placeholder="Enter a task"
          className="p-2 border rounded-lg"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add
        </button>
      </div>
      <ToDoList
        todos={todos}
        deleteTask={deleteTask}
        toggleComplete={toggleComplete}
        editTask={editTask}
      />
    </div>
  );
}

export default App;
