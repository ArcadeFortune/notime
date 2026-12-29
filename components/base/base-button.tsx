import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export default function BaseButton({
  children,
  type = "button",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`px-2 py-1 text-start font-medium cursor-pointer select-none rounded border not-hover:border-transparent hover:border-gray-300 hover:shadow-sm text-ellipsis overflow-hidden whitespace-nowrap ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
