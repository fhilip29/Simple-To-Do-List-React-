import React, { useState } from "react";

function Handler() {
  const [name, setName] = useState("John Does");
  const [quantity, setQuantity] = useState(1);

  const handleChange = (e) => {
    setName(e.target.value);
  };

  const handleQuantity = (e) => {
    setQuantity(e.target.value);
  };

  return (
    <>
      <input type="text" value={name} onChange={handleChange} />
      <p>Name: {name}</p>

      <input type="number" value={quantity} onChange={handleQuantity} />
      <p>Quantity: {quantity}</p>
    </>
  );
}
export default Handler;
