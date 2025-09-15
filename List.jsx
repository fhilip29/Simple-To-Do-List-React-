function List() {
  const fruits = [
    { id: 1, Name: "Apple", Calories: 95 },
    { id: 2, Name: "Banana", Calories: 105 },
    { id: 3, Name: "Cherry", Calories: 50 },
  ];

  const sortAlphabet = fruits.sort((a, b) => a.Name.localeCompare(b.Name));
  const srtAlphabetReverse = fruits.sort((a, b) =>
    b.Name.localeCompare(a.Name)
  );
  const sortCalories = fruits.sort((a, b) => a.Calories - b.Calories);
  const sortCaloriesReverse = fruits.sort((a, b) => b.Calories - a.Calories);
  const lowCalFruits = fruits.filter((fruit) => fruit.Calories < 100);

  const listItems = lowCalFruits.map((lowCalFruit) => (
    <li key={lowCalFruit.id}>
      {lowCalFruit.Name} : &nbsp; <b>{lowCalFruit.Calories}</b>
    </li>
  ));
  return <ul>{listItems}</ul>;
}
export default List;
