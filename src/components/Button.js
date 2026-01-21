const Button = ({ name }) => {
  return (
    <button className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg whitespace-nowrap flex-shrink-0 text-sm font-medium transition-colors">
      {name}
    </button>
  );
};

export default Button;





