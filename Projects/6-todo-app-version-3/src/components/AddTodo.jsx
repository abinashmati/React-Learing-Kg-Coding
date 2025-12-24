import { useState } from "react";

function AddTodo({ onCreateButtonClick }) {
  let [todoName, setTodoName] = useState("");
  let [dueDate, setdueDate] = useState("");

  let onTodoNameChange = (event) => {
    setTodoName(event.target.value);
  };
  let onDueDateChange = (event) => {
    setdueDate(event.target.value);
  };

  let handleCreateButtonClick = (todoName, dueDate) => {
    onCreateButtonClick(todoName, dueDate);
    setTodoName("");
    setdueDate("");
  };

  return (
    <div className="container addtodo-container">
      <div className="row my-row">
        <div className="col-6">
          <input
            type="text"
            placeholder="Enter Todo Here"
            value={todoName}
            onChange={onTodoNameChange}
          />
        </div>
        <div className="col-4">
          <input type="date" value={dueDate} onChange={onDueDateChange} />
        </div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-success my-button"
            onClick={() => handleCreateButtonClick(todoName, dueDate)}
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}
export default AddTodo;
