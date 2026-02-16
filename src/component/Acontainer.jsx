import ReactKeyPress from "../screen/ReactKeyPress";

const Acontainer = ({toggle, onToggle}) => {
  const handleClick = () => {
    onToggle("A");
  };

  return (
    <ReactKeyPress.Item keys="shift a" onPress={handleClick} description="Click A or Press shift+a to toggle A">
      <div onClick={handleClick} className={toggle === 'A' ? 'toggleContaineractive' : 'toggleContainer'}>
        <h1>A</h1>
        {toggle === "A" && <p>Active</p>}
      </div>
    </ReactKeyPress.Item>
  );
};

export default Acontainer;
