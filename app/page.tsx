import Dialog from "@/components/dialog";
import NewTask from "@/components/new-task";
import Sidebar from "@/components/sidebar/sidebar";
import SidebarButton from "@/components/sidebar/sidebar-btn";
import SidebarSeparator from "@/components/sidebar/sidebar-separator";
import SidebarSpacing from "@/components/sidebar/sidebar-spacing";

export default function Home() {
  return (
    <div className="flex h-full">
      <Sidebar>
        <SidebarButton>NotiMe</SidebarButton>
        <SidebarButton>Settings</SidebarButton>
        <SidebarButton>Add New</SidebarButton>
        <SidebarSeparator />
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
      </Sidebar>

      <div className="flex-1 p-4 rounded border border-gray-300 shadow-sm">
        <header className="flex justify-between mb-4">
          <h1 className="text-2xl font-bold">Home</h1>
          {/* <NewTask channels={[{ id: "1", name: "sdf" }]} /> */}
        </header>
        <main>
          <div className="p-4 rounded border border-gray-300 shadow-sm">
            <h2 className="text-xl font-bold">New game released</h2>
            <span>Lorem Ipsum.</span>
          </div>
        </main>
      </div>
    </div>
  );
}
