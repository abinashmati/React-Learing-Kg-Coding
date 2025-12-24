import MyButton from "./MyButton";
import Random from "./Random";

function App() {
  let name = "Abinash";
  let messageNumber = 1;

  let getFullName = () => {
    return "Abinash Mati";
  };

  return (
    <>
      <h2>Hello {name}</h2>
      <h2>
        Message No {messageNumber} : My Full Name is {getFullName()}
      </h2>
      <Random></Random>
      <Random></Random>
      <MyButton></MyButton>
    </>
  );
}
export default App;
