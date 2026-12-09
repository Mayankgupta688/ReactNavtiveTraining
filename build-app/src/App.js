import logo from './logo.svg';
import './App.css';
import OtherComponent from "./OtherComponent";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Hello Sunlife...
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React - React Component
        </a>
      </header>

      <OtherComponent></OtherComponent>
    </div>
  );
}

export default App;
