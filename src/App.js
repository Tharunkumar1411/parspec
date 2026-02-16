import React from 'react';
import './App.css';
import ReactKeyPress from './screen/ReactKeyPress';
import Acontainer from './component/Acontainer';
import Bcontainer from './component/Bcontainer';
import Ccontainer from './component/Ccontainer';
import Dcontainer from './component/Dcontainer';
import HelpToogle from './component/HelpToogle';
import ToggleMount from './component/ToggleMount';

function App() {
  const [onToggle, setOnToggle] = React.useState("");

  const handleToggle = (value) => {
    setOnToggle((prev) => (prev === value ? "" : value));
  };

  return (
    <div className="App">
      <ReactKeyPress>
        <Acontainer toggle={onToggle} onToggle={handleToggle} />
        <Bcontainer toggle={onToggle} onToggle={handleToggle} />
        <Ccontainer toggle={onToggle} onToggle={handleToggle} />
        <ToggleMount label="D">
          <Dcontainer toggle={onToggle} onToggle={handleToggle} />
        </ToggleMount>
        <HelpToogle />
      </ReactKeyPress>
    </div>
  );
}

export default App;
