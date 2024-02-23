import React, { FC } from "react";
import PropTypes from "prop-types";

interface ButtonProps {
  text: string;
  className: string;
  ariaLabel?: string; 
}

const Button: FC<ButtonProps> = ({ text, className, ariaLabel }) => {
  return (
    <button type="submit" className={className} aria-label={ariaLabel}>
      {text}
    </button>
  );
};

Button.propTypes = {
  text: PropTypes.string.isRequired,
  className: PropTypes.string.isRequired,
  ariaLabel: PropTypes.string, 
};

export default Button;
