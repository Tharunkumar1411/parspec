import { useState } from "react";

const ToggleMount = ({ label, children }) => {
  const [mounted, setMounted] = useState(true);

  return (
    <>
      {mounted && children}
      <button onClick={() => setMounted(!mounted)}>
        {mounted ? `Unmount ${label}` : `Mount ${label}`}
      </button>
    </>
  );
};

export default ToggleMount;
