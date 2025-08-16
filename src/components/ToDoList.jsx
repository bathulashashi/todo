import ToDoItem from "./ToDoItems";

function ToDoList({ todos, deleteTask, toggleComplete, editTask }) {
  return (
    <ul className="mt-6 w-full max-w-md">
      {todos.map(todo => (
        <ToDoItem
          key={todo.id}
          todo={todo}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
          editTask={editTask}
        />
      ))}
    </ul>
  );
}

export default ToDoList;
