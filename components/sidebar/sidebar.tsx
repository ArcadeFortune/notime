import { ReactNode } from "react";
interface SidebarProps {
  children: ReactNode;
}

export default function Sidebar({ children }: SidebarProps) {
  return (
    <aside className="flex flex-col h-full max-h-full w-1/5 min-w-28 max-w-64 rounded border border-r-0 border-gray-300 shadow-sm">
      <div className="flex-1 flex flex-col p-2 overflow-auto scrollbar-thin scrollbar-thumb-gray-300">{children}</div>
    </aside>
  );
}
