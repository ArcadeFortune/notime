import { ReactNode } from "react";
import BaseButton from "../base/base-button";

export default function SidebarButton({ children }: { children: ReactNode }) {
  return <BaseButton>{children}</BaseButton>;
}
