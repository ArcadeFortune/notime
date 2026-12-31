import { Suspense } from "react";
import SidebarButton from "./sidebar-btn";
import SidebarSeparator from "./sidebar-separator";
import SidebarTasks from "./sidebar-tasks";

export default function Sidebar() {
  return (
    <aside className="flex flex-col h-full max-h-full w-1/5 min-w-28 max-w-64 rounded border border-r-0 border-gray-300 shadow-sm">
      <div className="flex-1 flex flex-col p-2 overflow-auto scrollbar-thin scrollbar-thumb-gray-300">
        <SidebarButton href="/">NotiMe</SidebarButton>
        <SidebarButton href="login">Settings</SidebarButton>
        <SidebarButton href="new">Add New</SidebarButton>
        <SidebarSeparator />
        <Suspense fallback={<div>loading</div>}>
          <SidebarTasks />
        </Suspense>
        <SidebarButton>Gaming</SidebarButton>
        <SidebarButton>Gaming</SidebarButton>
        <SidebarButton>Gaming</SidebarButton>
        <SidebarButton>Gaming</SidebarButton>
        <SidebarButton>Gaming</SidebarButton>
        <SidebarButton>Gaming</SidebarButton>
        <SidebarButton>Gaming</SidebarButton>
        <SidebarButton>Gaming</SidebarButton>
        <SidebarButton>Gaming</SidebarButton>
        <SidebarButton>Gaming</SidebarButton>
        <SidebarButton>Gaming</SidebarButton>
        <SidebarButton>Gaming</SidebarButton>
      </div>
    </aside>
  );
}
