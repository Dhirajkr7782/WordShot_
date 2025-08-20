import Button from '../button/Button';
import TextInput from '../TextInput/TextInput';

function TextInputForm({ inputType, handleFormSubmit, handleFormChange, handleShowHideClick }) {
  return (
    <form onSubmit={handleFormSubmit} className="space-y-4 max-w-xl">
      <TextInput
        type={inputType}
        label="Enter a word or a phrase"
        placeholder="Enter a word or phrase here ..."
        onChangeHandler={handleFormChange}
      />

      <div className="flex items-center gap-3">
        <Button styleType="warning" text={inputType === 'password' ? 'Show' : 'Hide'} onClickHandler={handleShowHideClick} />
        <Button type="submit" styleType="primary" text="Submit" />
      </div>
    </form>
  );
}
export default TextInputForm;