import styles from "./FoodInput.module.css";
const FoodInput = ({ handleOnChnage }) => {
  return (
    <input
      type="text"
      placeholder="Enter food item here"
      className={styles.foodInput}
      onChange={handleOnChnage}
    />
  );
};
export default FoodInput;
