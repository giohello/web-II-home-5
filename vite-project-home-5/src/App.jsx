import "./App.css";
import Table from "./components/Table";
function App() {
  return (
    <div className="table">
      <div>
        <p>USER</p>
        <p>USER ROLE</p>
        <p>STATUS</p>
        <p>SOCIAL PROFILE</p>
        <p>RATING</p>
        <p>LAST LOGIN</p>
        <p>EDIT INFO</p>
      </div>
      <Table />
    </div>
  );
}

export default App;
