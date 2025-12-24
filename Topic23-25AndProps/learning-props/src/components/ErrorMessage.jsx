const ErrorMessage = ({ foodItems }) => {
  return <>{foodItems.length === 0 && <h3>I am still Hungry.!</h3>}</>;
};
export default ErrorMessage;
