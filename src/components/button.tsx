import React, { FC, MouseEvent } from "react";
import PropTypes from "prop-types";

interface ButtonProps {
  text: string;
  className?: string;
  ariaLabel: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

const Button: FC<ButtonProps> = ({ text, className, ariaLabel, onClick }) => {
  return (
    <button type="submit" className={className} aria-label={ariaLabel} onClick={onClick}>
      {text}
    </button>
  );
};

Button.propTypes = {
  text: PropTypes.string.isRequired,
  className: PropTypes.string,
  ariaLabel:  PropTypes.string.isRequired,
  onClick: PropTypes.func,
};

export default Button;
