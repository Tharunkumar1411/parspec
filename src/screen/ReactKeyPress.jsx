import { useEffect, useRef, createContext, useContext, useState } from "react";

const KeyPressContext = createContext(null);

export const useKeyPress = () => useContext(KeyPressContext);

const ReactKeyPressItem = ({ keys, onPress, description, children }) => {
  const { registerCombo, unregisterCombo } = useKeyPress();
  const onPressRef = useRef(onPress);
  onPressRef.current = onPress;

  useEffect(() => {
    registerCombo(keys, () => onPressRef.current(), description);
    return () => {
      unregisterCombo(keys);
    };
  }, [keys]);

  return <>{children}</>;
};

const ReactKeyPress = ({ children }) => {
  const listenerRef = useRef(null);
  if (!listenerRef.current && window.keypress) {
    listenerRef.current = new window.keypress.Listener();
  }
  const [combos, setCombos] = useState([]);

  const registerCombo = (keys, callback, description) => {
    if (listenerRef.current) {
      listenerRef.current.simple_combo(keys, callback);
      setCombos((prev) => [...prev, { keys, description }]);
    }
  };

  const unregisterCombo = (keys) => {
    if (listenerRef.current) {
      listenerRef.current.unregister_combo(keys);
      setCombos((prev) => prev.filter((c) => c.keys !== keys));
    }
  };

  return (
    <KeyPressContext.Provider value={{ registerCombo, unregisterCombo, combos }}>
      <div>
        <div className="grid-container">
          {children}
        </div>
      </div>
    </KeyPressContext.Provider>
  );
};

ReactKeyPress.Item = ReactKeyPressItem;

export default ReactKeyPress;
