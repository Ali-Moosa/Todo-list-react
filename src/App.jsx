import { useState } from "react";
import TodoInput from "./TodoInput.jsx";
import TodoList from "./TodoList.jsx";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [inputVal, setInputVal] = useState("");
  const [editId, setEditId] = useState(null);

  function handleChange(e) {
    setInputVal(e.target.value);
  }

  const addTodo = () => {
    if (
      inputVal.trim() &&
      !todos.some((todo) => todo.text === inputVal) &&
      editId === null
    ) {
      // array.some checks whether at least one element in the array passes a condition and returns boolean
      const newTodo = {
        id: Date.now(),
        text: inputVal,
      };
      setTodos([...todos, newTodo]);
      setInputVal("");
    } else if (editId) {
      const updatedTodo = todos.map((todo) =>
        todo.id === editId ? { ...todo, text: inputVal } : todo,
      );
      setTodos(updatedTodo);
      setEditId(null);
      setInputVal("");
      return;
    } else {
      alert("Reapeated or empty");
      setInputVal("");
    }
  };

  const del = (id) => {
    const retained = todos.filter((item) => item.id !== id);
    setTodos(retained);
  };

  const edit = (id, text) => {
    const edited = todos.filter((item) => item.id === id);
    setInputVal(text);
    setEditId(id);
  };

  return (
    <>
      <div className="outer">
        <div className="container">
          <h1>To Do List</h1>
          <TodoInput
            addTodo={addTodo}
            editId={editId}
            handleChange={handleChange}
            inputVal={inputVal}
          />
          <div>
            <table width="100%">
              <thead>
                <tr className="tr-head">
                  <th>Sr.</th>
                  <th width="60%">Task</th>
                  <th>Edit</th>
                  <th>Delete</th>
                </tr>
              </thead>
              <tbody>
                <TodoList todos={todos} del={del} edit={edit} />
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
