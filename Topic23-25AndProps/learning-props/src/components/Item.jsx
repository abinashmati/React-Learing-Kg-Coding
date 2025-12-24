import styles from "./Item.module.css";

const Item = ({ foodItem, hadnleBuyButtonClick }) => {
  return (
    <li className={`list-group-item ${styles["my-item"]}`}>
      <span className={styles["my-span"]}>{foodItem}</span>
      <button
        type="button"
        className={`btn btn-primary ${styles.button}`}
        onClick={hadnleBuyButtonClick}
      >
        Buy
      </button>
    </li>
  );
};
export default Item;
