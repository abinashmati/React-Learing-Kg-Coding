function Random() {
  let randomNumber = Math.random();

  return (
    <h2 style={{ backgroundColor: "lightgreen" }}>
      Random Number is : {randomNumber}
    </h2>
  );
}
export default Random;
