import TodoItem from "./TodoItem";
import styles from "./TodoItems.module.css";

let TodoItems = ({ todoItems, onDelete }) => {
  return (
    <div className={styles.itemsContainer}>
      {todoItems.map((item) => (
        <TodoItem
          todoName={item.name}
          todoDate={item.dueDate}
          key={item.name}
          onDelete={onDelete}
        ></TodoItem>
      ))}
    </div>
  );
};
export default TodoItems;
