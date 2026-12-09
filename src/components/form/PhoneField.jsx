import Field from './Field.jsx';
import { formatPhone } from '../../utils/validation.js';

// Phone field: the number is formatted while typing, as in the order form of the site.
// While deleting the text is not changed, so Backspace works as usual.
export default function PhoneField({ name, value, onChange, ...fieldProps }) {
  function sendValue(newValue) {
    onChange({ target: { name, value: newValue } });
  }

  function handleChange(event) {
    const inputType = event.nativeEvent.inputType || '';
    const isDeleting = inputType.startsWith('delete');
    sendValue(isDeleting ? event.target.value : formatPhone(event.target.value));
  }

  // After leaving the field the number is formatted again.
  // Only "+7 (" without digits is cleared, so an optional field stays empty.
  function handleBlur() {
    let formatted = formatPhone(value);
    if (formatted === '+7 (') {
      formatted = '';
    }
    if (formatted !== value) {
      sendValue(formatted);
    }
  }

  return (
    <Field
      type="tel"
      autoComplete="tel"
      placeholder="+7 (900) 000-00-00"
      name={name}
      value={value}
      onChange={handleChange}
      onBlur={handleBlur}
      {...fieldProps}
    />
  );
}
