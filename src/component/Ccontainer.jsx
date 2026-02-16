import ReactKeyPress from "../screen/ReactKeyPress";

const Ccontainer = ({toggle, onToggle}) => {
  const handleClick = () => {
    onToggle("C");
  };

  return (
    <ReactKeyPress.Item keys="shift c" onPress={handleClick} description="Click C or Press shift+c to toggle C">
      <div onClick={handleClick} className={toggle === 'C' ? 'toggleContaineractive' : 'toggleContainer'}>
        <h1>C</h1>
        {toggle === "C" && <p>Active</p>}
      </div>
    </ReactKeyPress.Item>
  );
};

export default Ccontainer;
