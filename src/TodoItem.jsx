import { FaPencilAlt } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import "./App.css";

function TodoItem({ taskId, index, taskText, del, edit }) {
  return (
    <>
      <tr className="dosdiv" key={taskId}>
        <td>&nbsp; {index + 1}.</td>
        <td width="60%">{taskText}</td>
        <td width="12%">
          <FaPencilAlt
            onClick={() => edit(taskId, taskText)}
            style={{
              color: "green",
              cursor: "pointer",
              alignItem: "center",
            }}
          />
        </td>
        <td width="12%">
          <FaTrash
            style={{ color: "red", cursor: "pointer" }}
            onClick={() => del(taskId)}
          />
        </td>
      </tr>
    </>
  );
}
export default TodoItem;
