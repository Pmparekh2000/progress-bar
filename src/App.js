import logo from './logo.svg';
import './App.css';
import ProgressBar from './components/ProgressBar';
import { useState } from 'react';

function App() {
  const [show, setShow] = useState(false);
  return (
    <div className="App">
      {show ? <ProgressBar /> : <></>}
      <button onClick={() => setShow((prevValue) => !prevValue)}>Toggle</button>
    </div>
  );
}

export default App;
