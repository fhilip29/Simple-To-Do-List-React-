import './App.css';

function Button() {
  const handleClick = (name) => {
    alert(`Hello, ${name}`);
  };

  return (
    <button
      onClick={() => handleClick("Fhilip")}
      className="red-button"
    >
      Click Me
    </button>
  );
}

export default Button;
