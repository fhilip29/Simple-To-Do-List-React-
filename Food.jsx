import React, { useState } from "react";
function Food() {
  const [foods, setFoods] = useState(["Pizza", "Sushi", "Tacos"]);

  function addFood() {
    const newfood = document.getElementById("foodId").value;
    document.getElementById("foodId").value = "";
    newfood == "" ? alert("Enter Food") : setFoods([...foods, newfood]);
  }
  function removeFood() {
    const removeFood = document.getElementById("foodId").value;
    document.getElementById("foodId").value = "";
  }

  return (
    <div>
      <h1>Foods</h1>
      <ul>
        {foods.map((food, index) => (
          <li key={index}>{food}</li>
        ))}
      </ul>
      <input type="Text" id="foodId" placeholder="Enter Food"></input>
      <button onClick={addFood}>Add Food</button>
      <button onClick={removeFood}>Remove Food</button>
    </div>
  );
}
export default Food;
