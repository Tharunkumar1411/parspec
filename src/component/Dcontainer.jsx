import ReactKeyPress from "../screen/ReactKeyPress";

const Dcontainer = ({toggle, onToggle}) => {
  const handleClick = () => {
    onToggle("D");
  };

  return (
    <ReactKeyPress.Item keys="shift d" onPress={handleClick} description="Click D or Press shift+d to toggle D">
      <div onClick={handleClick} className={toggle === 'D' ? 'toggleContaineractive' : 'toggleContainer'}>
        <h1>D</h1>
        {toggle === "D" && <p>Active</p>}
      </div>
    </ReactKeyPress.Item>
  );
};

export default Dcontainer;
