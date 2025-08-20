import getButton from './getButton';

function Button({ text, onClickHandler, styleType = 'primary', type = 'button', className = '' }) {
  return (
    <button
      onClick={onClickHandler}
      type={type}
      className={`px-4 py-2 rounded-md text-white ${getButton(styleType)} ${className}`}
    >
      {text}
    </button>
  );
}

export default Button;