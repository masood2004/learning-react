import Card from "./Card";
import Student from "./Student";

function App() {
  return (
    <>
      {/* <Card />
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
      <Card /> */}

      <Student name="tehseen" age="21" isStudent={true} />
      <Student />
    </>
  );
}

export default App;
