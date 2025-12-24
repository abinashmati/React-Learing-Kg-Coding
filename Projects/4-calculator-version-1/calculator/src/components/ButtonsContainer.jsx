import styles from "./ButtonsContainer.module.css";
import Button from "./Button";

function ButtonsContainer() {
  let buttonNames = [
    "c",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];
  return (
    <div className={styles.buttonsContainer}>
      {buttonNames.map((item) => (
        <Button buttonText={item} key={item}></Button>
      ))}
    </div>
  );
}
export default ButtonsContainer;
