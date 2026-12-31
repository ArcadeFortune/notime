import { ReactNode } from "react";

interface PageProps {
  children?: ReactNode;
  title: string;
}

export default function Page({ children, title }: PageProps) {
  return (
    <div className="flex-1 p-4 rounded border border-gray-300 shadow-sm">
      <header className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">{title}</h1>
      </header>
      <main>{children}</main>
    </div>
  );
}
