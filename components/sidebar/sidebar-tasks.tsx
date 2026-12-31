import { createClient } from "@/supabase/server";
import SidebarButton from "./sidebar-btn";

export default async function SidebarTasks() {
  const supabase = await createClient();
  const { data: tasks, error } = await supabase.from("tasks").select("*");
  if (error) {
    console.warn(error);
    return "error loading tasks.";
  }
  console.log(tasks);
  return tasks?.map((t, i) => <SidebarButton key={i}>{t.title}</SidebarButton>);
}
