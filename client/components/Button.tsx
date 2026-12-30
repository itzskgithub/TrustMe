import type { ComponentProps } from "react";

type Props = ComponentProps<"button"> & { variant?: "primary" | "quiet" };

export function Button(
  { variant = "primary", 
    type = "button", 
    className = "", 
    ...props 
  }: Props) {
  return <button 
            type={type} 
            className={`button ${variant} ${className}`} 
            {...props} 
          />;
}
