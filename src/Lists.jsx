function Lists() {
  const fruits = [
    { name: "apple", calories: 32 },
    { name: "banana", calories: 54 },
    { name: "orange", calories: 47 },
    { name: "grapes", calories: 69 },
    { name: "mango", calories: 60 },
    { name: "pineapple", calories: 50 },
    { name: "strawberry", calories: 33 },
    { name: "watermelon", calories: 30 },
    { name: "kiwi", calories: 41 },
    { name: "pear", calories: 57 },
  ];

  //   fruits.sort((a, b) => a.name.localeCompare(b.name)); // alphabetical order
  //   fruits.sort((a, b) => b.name.localeCompare(a.name)); // reverse alphabetical order

  //   fruits.sort((a, b) => a.calories - b.calories); // numeric order
  //   fruits.sort((a, b) => b.calories - a.calories); // reverse numeric order

  const fruitMap = fruits.map((fruit) => (
    <li key={fruit.name}>
      {fruit.name}: {fruit.calories} calories
    </li>
  ));

  return <ol>{fruitMap}</ol>;
}

export default Lists;
