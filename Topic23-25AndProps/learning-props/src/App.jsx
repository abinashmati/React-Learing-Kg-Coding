import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import FoodItems from "./components/FoodItems";
import ErrorMessage from "./components/ErrorMessage";
import Container from "./components/Container";
import FoodInput from "./components/FoodInput";

function App() {
  let foodItems = ["Dal", "Green vegis", "Rice", "Salad", "Milk", "Ghee"];
  //let foodItems = [];

  const handleOnChnage = (event) => {
    console.log(event.target.value);
  };

  return (
    <>
      <Container>
        <h1 className="my-heading">Healthy Foods</h1>
        <ErrorMessage foodItems={foodItems}></ErrorMessage>
        <FoodInput handleOnChnage={handleOnChnage} />
        <FoodItems foodItems={foodItems}></FoodItems>
      </Container>

      <Container>
        <p>These are the healthy food items</p>
      </Container>
    </>
  );
}

export default App;
