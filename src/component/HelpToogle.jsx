import { useState } from "react";
import { useKeyPress } from "../screen/ReactKeyPress";

const HelpToogle = () => {
  const [show, setShow] = useState(false);
  const { combos } = useKeyPress();

  return (
    <div className="help-toogle">
      <button onClick={() => setShow(!show)}>{show ? "Hide Help" : "Show Help"}</button>
      {show && (
        <div className="help-toogle-list">
          {combos.map((combo, index) => (
            <div className="help-toogle-item" key={index}>
              {combo.description}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HelpToogle;
