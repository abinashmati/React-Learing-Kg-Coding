import Item from "./Item";

const FoodItems = ({ foodItems }) => {
  return (
    <ul className="list-group">
      {foodItems.map((item) => (
        <Item
          key={item}
          foodItem={item}
          hadnleBuyButtonClick={() => console.log(`${item} bought`)}
        ></Item>
      ))}
    </ul>
  );
};
export default FoodItems;
