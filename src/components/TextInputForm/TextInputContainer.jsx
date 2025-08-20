import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TextInputForm from './TextInputForm';
import wordStore from '../../stores/wordStore';

function TextInputFormContainer() {
  const [inputType, setInputType] = useState('password');
  const [value, setValue] = useState('');
  const navigate = useNavigate();
  const { setWord } = wordStore();

  function handleFormSubmit(event) {
    event.preventDefault();
    if (value.trim()) {
      setWord(value.trim());
      navigate('/play', { state: { wordSelected: value.trim() } });
    }
  }

  function handleFormChange(event) {
    setValue(event.target.value);
  }

  function handleShowHideClick() {
    setInputType((t) => (t === 'password' ? 'text' : 'password'));
  }

  useEffect(() => {
    // mount log
  }, []);

  return (
    <TextInputForm
      inputType={inputType}
      handleFormSubmit={handleFormSubmit}
      handleShowHideClick={handleShowHideClick}
      handleFormChange={handleFormChange}
    />
  );
}
export default TextInputFormContainer;