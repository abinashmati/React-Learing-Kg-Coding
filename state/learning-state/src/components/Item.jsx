import styles from "./Item.module.css";

const Item = ({ foodItem, hadnleBuyButtonClick, bought }) => {
  return (
    <li
      className={`list-group-item ${styles["my-item"]} ${bought && "active"}`}
    >
      <span className={styles["my-span"]}>{foodItem}</span>
      <button
        type="button"
        className={`btn btn-info ${styles.button}`}
        onClick={hadnleBuyButtonClick}
      >
        Buy
      </button>
    </li>
  );
};
export default Item;
