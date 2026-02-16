import ReactKeyPress from "../screen/ReactKeyPress";

const Bcontainer = ({toggle, onToggle}) => {
  const handleClick = () => {
    onToggle("B");
  };

  return (
    <ReactKeyPress.Item keys="shift b" onPress={handleClick} description="Click B or Press shift+b to toggle B">
      <div onClick={handleClick} className={toggle === 'B' ? 'toggleContaineractive' : 'toggleContainer'}>
        <h1>B</h1>
        {toggle === "B" && <p>Active</p>}
      </div>
    </ReactKeyPress.Item>
  );
};

export default Bcontainer;
