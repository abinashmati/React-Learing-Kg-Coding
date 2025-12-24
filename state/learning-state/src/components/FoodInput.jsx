import styles from "./FoodInput.module.css";
const FoodInput = ({ handleOnChnage, handleonKeyDown }) => {
  return (
    <input
      type="text"
      placeholder="Enter food item here"
      className={styles.foodInput}
      onChange={handleOnChnage}
      onKeyDown={handleonKeyDown}
    />
  );
};
export default FoodInput;
