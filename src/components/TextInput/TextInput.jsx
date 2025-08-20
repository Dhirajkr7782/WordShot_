function TextInput({ type = 'text', label, placeholder = 'Enter your input here', onChangeHandler }) {
  return (
    <label className="block space-y-2">
      {label && <span className="text-gray-700 font-medium">{label}</span>}
      <input
        type={type}
        className="px-4 py-2 border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder={placeholder}
        onChange={onChangeHandler}
      />
    </label>
  );
}
export default TextInput;