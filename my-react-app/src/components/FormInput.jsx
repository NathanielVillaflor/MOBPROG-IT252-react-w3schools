// Checklist: forwardRef — lets the parent form focus this input with a ref
import { forwardRef } from 'react';

const FormInput = forwardRef(({ label, id, ...rest }, ref) => (
  <div className="field">
    <label htmlFor={id}>{label}</label>
    <input id={id} ref={ref} {...rest} />
  </div>
));

FormInput.displayName = 'FormInput';
export default FormInput;