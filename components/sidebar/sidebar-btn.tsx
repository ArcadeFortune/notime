import { ReactNode } from "react";
import BaseButton from "../base/base-button";
import Link from "next/link";

interface SidebarButtonProps {
  children: ReactNode;
  href?: string;
}

export default function SidebarButton({ children, href }: SidebarButtonProps) {
  return (
    <Link
      href={href ?? "/"}
      className="px-2 py-1 text-start font-medium cursor-pointer select-none rounded border not-hover:border-transparent hover:border-gray-300 hover:shadow-sm text-ellipsis overflow-hidden whitespace-nowrap ${className}"
    >
      {children}
    </Link>
  );
  return <BaseButton>{children}</BaseButton>;
}
