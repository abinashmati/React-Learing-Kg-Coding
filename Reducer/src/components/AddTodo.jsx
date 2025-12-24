import { useContext } from "react";
import { useRef } from "react";
import { MdAddComment } from "react-icons/md";
import { TodoItemsContext } from "../store/todo-items-store";

function AddTodo({ onCreateButtonClick }) {
  let { addNewItem } = useContext(TodoItemsContext);

  let todoNameElement = useRef("");
  let dueDateElement = useRef("");

  let handleCreateButtonClick = (event) => {
    event.preventDefault();
    let todoName = todoNameElement.current.value;
    let dueDate = dueDateElement.current.value;

    addNewItem(todoName, dueDate);

    todoNameElement.current.value = "";
    dueDateElement.current.value = "";
  };

  return (
    <div className="container addtodo-container">
      <form className="row my-row" onSubmit={handleCreateButtonClick}>
        <div className="col-6">
          <input
            type="text"
            placeholder="Enter Todo Here"
            ref={todoNameElement}
          />
        </div>
        <div className="col-4">
          <input type="date" ref={dueDateElement} />
        </div>
        <div className="col-2">
          <button type="submit" className="btn btn-success my-button">
            <MdAddComment />
          </button>
        </div>
      </form>
    </div>
  );
}
export default AddTodo;
