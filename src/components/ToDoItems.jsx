import { useState } from "react";

function ToDoItem({ todo, deleteTask, toggleComplete, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  return (
    <li className="flex justify-between items-center bg-white p-3 rounded-lg shadow mb-2">
      {isEditing ? (
        <input
          value={newText}
          onChange={e => setNewText(e.target.value)}
          className="p-1 border rounded"
        />
      ) : (
        <span
          onClick={() => toggleComplete(todo.id)}
          className={`cursor-pointer ${todo.completed ? "line-through text-gray-500" : ""}`}
        >
          {todo.text}
        </span>
      )}

      <div className="flex gap-2">
        {isEditing ? (
          <button
            onClick={() => { editTask(todo.id, newText); setIsEditing(false); }}
            className="bg-green-500 hover:bg-green-600 text-white px-2 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-2 rounded"
          >
            Edit
          </button>
        )}
        <button
          onClick={() => deleteTask(todo.id)}
          className="bg-red-500 hover:bg-red-600 text-white px-2 rounded"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default ToDoItem;

