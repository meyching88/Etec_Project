import React from "react";

// child component
const Child = (props) => {
  return (
    <div>
      <h1>Child</h1>
      <h2>My name is : {props.name}</h2>
      <h2>I'm {props.age} year old.</h2>
    </div>
  );
};

export default Child;
