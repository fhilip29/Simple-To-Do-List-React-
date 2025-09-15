import React, { useState } from "react";

function Cars() {
  const [cars, setCars] = useState([]);
  const [carYear, setCarYear] = useState(new Date().getFullYear());
  const [carMake, setCarMake] = useState("");
  const [carModel, setCarModel] = useState("");

  function addCar() {
    const newCar = { Year: carYear, Make: carMake, Model: carModel };

    setCars((c) => [...cars, newCar]);
    setCarYear(new Date().getFullYear());
    setCarMake("");
    setCarModel("");
  }
  function removeCar(index) {
    setCars((c) => c.filter((_, i) => i !== index));
  }

  function handleCarYear(e) {
    setCarYear(e.target.value);
  }

  function handleCarMake(e) {
    setCarMake(e.target.value);
  }
  function handleCarModel(e) {
    setCarModel(e.target.value);
  }

  return (
    <div>
      <h1>List of Cars</h1>
      <ul>
        {cars.map((car, index) => (
          <li key={index} onClick={() => removeCar(index)}>
            {car.Year} {car.Make} {car.Model}
          </li>
        ))}
      </ul>
      <input
        type="number"
        id="carYear"
        value={carYear}
        onChange={handleCarYear}
        placeholder="Enter Year"
      />
      <br />
      <input
        type="text"
        id="carMake"
        value={carMake}
        onChange={handleCarMake}
        placeholder="Enter Car Brand"
      />
      <br />
      <input
        type="text"
        id="carModel"
        value={carModel}
        onChange={handleCarModel}
        placeholder="Enter Car Model"
      />
      <br />
      <button onClick={addCar}>Add Car</button>
      <button onClick={removeCar}>Remove Car</button>
    </div>
  );
}
export default Cars;
