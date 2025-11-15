import React, { forwardRef } from "react";

const Button = forwardRef(({ className = "", ...props }, ref) => {
  return <button ref={ref} className={className} {...props} />;
});

Button.displayName = "Button";
export default Button;
