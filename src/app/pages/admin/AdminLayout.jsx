import { Outlet } from "react-router-dom";
import { SidebarProvider } from "../../../contexts/SidebarContext.jsx";
import SideBar from "../../components/SideBar.jsx";

export default function AdminLayout() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex bg-background text-foreground theme-transition">
        <SideBar />
        <main className="flex-1 min-h-screen overflow-auto">
          <div className="p-6 min-h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
