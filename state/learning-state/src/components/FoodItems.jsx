import { useState } from "react";
import Item from "./Item";

const FoodItems = ({ foodItems }) => {
  let [activeItems, setActiveItems] = useState([]);

  const onBuyButtonClick = (item) => {
    console.log(`${item} bought`);
    let newActiveItem = [...activeItems, item];
    setActiveItems(newActiveItem);
  };

  return (
    <ul className="list-group">
      {foodItems.map((item) => (
        <Item
          key={item}
          foodItem={item}
          bought={activeItems.includes(item)}
          hadnleBuyButtonClick={() => onBuyButtonClick(item)}
        ></Item>
      ))}
    </ul>
  );
};
export default FoodItems;
