// Form field: label, input and error text under it.
// Other props (name, type, value, onChange...) go to the input.
export default function Field({ id, label, error, required, multiline, ...inputProps }) {
  const errorId = id + '-error';
  const Input = multiline ? 'textarea' : 'input';

  return (
    <div className="order-form__field">
      <label className="order-form__label" htmlFor={id}>
        {label}
        {required && <span className="order-form__required" aria-hidden="true"> *</span>}
      </label>
      <Input
        className={multiline ? 'order-form__textarea' : 'order-form__input'}
        id={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={errorId}
        required={required}
        {...inputProps}
      />
      <p className="order-form__error" id={errorId}>{error}</p>
    </div>
  );
}
