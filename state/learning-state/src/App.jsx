import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import FoodItems from "./components/FoodItems";
import ErrorMessage from "./components/ErrorMessage";
import Container from "./components/Container";
import FoodInput from "./components/FoodInput";

function App() {
  let [textToShow, settextToShow] = useState();
  const handleOnChnage = (event) => {
    settextToShow(event.target.value);
  };

  let [foodItems, setFoodItems] = useState([]);

  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      let newFoodItem = event.target.value;
      let newFoodItems = [...foodItems, newFoodItem];
      setFoodItems(newFoodItems);

      event.target.value = "";
      settextToShow("");
    }
  };

  return (
    <>
      <Container>
        <h1 className="my-heading">Healthy Foods</h1>
        <ErrorMessage foodItems={foodItems}></ErrorMessage>
        <FoodInput
          handleOnChnage={handleOnChnage}
          handleonKeyDown={onKeyDown}
        />
        <p>{textToShow}</p>
        <FoodItems foodItems={foodItems}></FoodItems>
      </Container>

      <Container>
        <p>These are the healthy food items</p>
      </Container>
    </>
  );
}

export default App;
