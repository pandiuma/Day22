import Counter from "./components/Counter";
import Users from "./components/Users";

function App() {
  return (
    <div>
      <h2>Day22 Tasks:</h2>
      <h2> Actions and Reducers</h2>
      <p> Actions:An action is an object that describes what should happen in the application. </p>
      <p> Reducers : A reducer is a pure function that updates the application state based on the
        action type.</p>
      <h2>Basic Action Creation:</h2>
      <p>export const INCREMENT = "INCREMENT";</p>
      <h2>Redux Fundamentals</h2>
      <Counter />
      <Users />
    </div>
  );
}

export default App;