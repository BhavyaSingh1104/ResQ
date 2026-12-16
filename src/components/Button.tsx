type ButtonProps = {
  text: string;
};

function Button({ text }: ButtonProps) {
  return (
    <button className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl">
      {text}
    </button>
  );
}

export default Button;