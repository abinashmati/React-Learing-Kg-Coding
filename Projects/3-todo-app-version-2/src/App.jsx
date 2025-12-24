import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItems";
import "./App.css";

function App() {
  let todoItems = [
    { name: "Buy Milk", dueDate: "04/11/2024" },
    { name: "Go to college", dueDate: "04/11/2024" },
  ];
  return (
    <>
      <center className="todo-container">
        <AppName></AppName>
        <AddTodo></AddTodo>
        <TodoItems todoItems={todoItems}></TodoItems>
      </center>
    </>
  );
}

export default App;
