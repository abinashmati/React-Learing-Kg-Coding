import styles from "./Button.module.css";

function Button({ buttonText, onButtonClick }) {
  return (
    <button
      type="button"
      className={styles.button}
      onClick={(event) => onButtonClick(event, buttonText)}
    >
      {buttonText}
    </button>
  );
}
export default Button;
