import React, { FC, useState, ChangeEvent } from 'react';
import PropTypes from 'prop-types';

interface CheckboxProps {
  label: string;
  checked?: boolean;
  className?: string;
  onChange?: (checked: boolean) => void;
}

const Checkbox: FC<CheckboxProps> = ({ label, checked = false, onChange,className }) => {
  const [isChecked, setChecked] = useState<boolean>(checked);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const newChecked = event.target.checked;
    setChecked(newChecked);
    if (onChange) {
      onChange(newChecked);
    }
  };

  return (
    <label className={className}>
      <input
        type="checkbox"
        checked={isChecked}
        onChange={handleChange}
        className='mr-2'
      />
      {label}
    </label>
  );
};

Checkbox.propTypes = {
  label: PropTypes.string.isRequired,
  className: PropTypes.string,
  checked: PropTypes.bool,
  onChange: PropTypes.func,
};

export default Checkbox;
