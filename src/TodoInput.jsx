import "./App.css";
function TodoInput({ addTodo, editId, handleChange, inputVal }) {
  return (
    <>
      <input
        id="inputTask"
        name="task"
        onKeyPress={(e) => e.key === "Enter" && addTodo()}
        value={inputVal}
        type="text"
        onChange={handleChange}
        maxLength="20"
      />
      <button onClick={addTodo}>{editId ? "Edit" : "Add"}</button>
    </>
  );
}

export default TodoInput;
