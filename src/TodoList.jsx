import TodoItem from "./TodoItem";
import "./App.css";
function TodoList({ todos, del, edit }) {
  return (
    <>
      {todos.map((task, idx) => (
        <TodoItem
          key={task.id}
          del={del}
          edit={edit}
          taskId={task.id}
          index={idx}
          taskText={task.text}
        />
      ))}
    </>
  );
}

export default TodoList;
