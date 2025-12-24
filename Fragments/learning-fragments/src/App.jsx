import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  let foodItems = ["Dal", "Green vegis", "Rice", "Salad", "Milk", "Ghee"];
  //let foodItems = [];

  //remove the whole content of the page and only show the return value
  // if (foodItems.length === 0) {
  //   return <h3>I am still Hungry.!</h3>;
  // }
  return (
    <>
      <h1>Healthy Foods</h1>
      {/* {foodItems.length === 0 ? <h3>I am still Hungry.!</h3> : null} */}
      {foodItems.length === 0 && <h3>I am still Hungry.!</h3>}
      <ul className="list-group">
        {foodItems.map((item) => (
          <li key={item} className="list-group-item">
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
