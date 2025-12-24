import { useState } from "react";
import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItems";
import "./App.css";
import WelcomeMessage from "./components/WelcomeMessage";

function App() {
  let [todoItems, setTodoItems] = useState([]);

  let handleCreateButtonClick = (itemName, dueDate) => {
    setTodoItems((currentTodoItems) => {
      let newTodoItem = [
        ...currentTodoItems,
        { name: itemName, dueDate: dueDate },
      ];
      return newTodoItem;
    });
  };

  let handleDeleteButtonClick = (todoName) => {
    let todoItemAfterRemoving = todoItems.filter(
      (item) => item.name !== todoName
    );
    setTodoItems(todoItemAfterRemoving);
  };

  return (
    <>
      <center className="todo-container">
        <AppName></AppName>
        <AddTodo onCreateButtonClick={handleCreateButtonClick}></AddTodo>
        {todoItems.length === 0 && <WelcomeMessage></WelcomeMessage>}
        <TodoItems
          todoItems={todoItems}
          onDelete={handleDeleteButtonClick}
        ></TodoItems>
      </center>
    </>
  );
}

export default App;
