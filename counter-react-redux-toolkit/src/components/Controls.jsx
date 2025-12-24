import React from "react";
import { useRef } from "react";
import { useDispatch } from "react-redux";
import { counterActions } from "../store/counter";
import { privacyActions } from "../store/privacy";

export default function Controls() {
  const inputElement = useRef();
  const dispatch = useDispatch();

  const handleIncrement = () => {
    dispatch(counterActions.increment());
  };

  const handleDecrement = () => {
    dispatch(counterActions.decrement());
  };

  const handleAdd = () => {
    dispatch(
      counterActions.add({
        num: inputElement.current.value,
      })
    );

    inputElement.current.value = "";
  };

  const handleSubtract = () => {
    dispatch(counterActions.subtract(inputElement.current.value));

    inputElement.current.value = "";
  };

  const handlePrivacyToggle = () => {
    dispatch(privacyActions.privacyToggle());
  };

  return (
    <>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button
          onClick={handleIncrement}
          type="button"
          className="btn btn-primary"
        >
          +1
        </button>

        <button
          onClick={handleDecrement}
          type="button"
          className="btn btn-success"
        >
          -1
        </button>
        <button
          onClick={handlePrivacyToggle}
          type="button"
          className="btn btn-warning"
        >
          Privacy Toggle
        </button>
      </div>
      <div
        style={{ marginTop: "10px" }}
        className="d-grid gap-2 d-sm-flex justify-content-sm-center"
      >
        <input ref={inputElement} type="text" placeholder="Enter number" />

        <button onClick={handleAdd} type="button" className="btn btn-info">
          Add
        </button>
        <button
          onClick={handleSubtract}
          type="button"
          className="btn btn-danger"
        >
          Subtract
        </button>
      </div>
    </>
  );
}

// const dispatch = useDispatch();

//   const handleIncrement = () => {
//     dispatch({ type: "INCREMENT" });
//   };

//   const handleDecrement = () => {
//     dispatch({ type: "DECREMENT" });
//   };

//   const handleAdd = () => {
//     dispatch({
//       type: "ADD",
//       payload: { num: Number(inputElement.current.value) },
//     });
//     inputElement.current.value = "";
//   };

//   const handleSubtract = () => {
//     dispatch({
//       type: "SUBTRACT",
//       payload: {
//         num: inputElement.current.value,
//       },
//     });
//     inputElement.current.value = "";
//   };

//   const handlePrivacyToggle = () => {
//     dispatch({ type: "PRIVACY_TOGGLE" });
//   };
