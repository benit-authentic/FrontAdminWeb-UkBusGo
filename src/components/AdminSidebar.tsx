import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Truck,
  CreditCard,
  History,
  BarChart3,
  Settings,
  Shield,
  LogOut,
  Bus
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    title: "Dashboard",
    url: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Étudiants",
    url: "/admin/students",
    icon: Users,
  },
  {
    title: "Chauffeurs",
    url: "/admin/drivers",
    icon: Truck,
  },
  {
    title: "Transactions",
    url: "/admin/transactions",
    icon: CreditCard,
  },
  {
    title: "Validations",
    url: "/admin/validations",
    icon: History,
  },
  {
    title: "Statistiques",
    url: "/admin/statistics",
    icon: BarChart3,
  },
  {
    title: "Paramètres",
    url: "/admin/settings",
    icon: Settings,
  },
  {
    title: "Administrateurs",
    url: "/admin/admins",
    icon: Shield,
  },
];

export function AdminSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/admin") {
      return location.pathname === "/admin";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <Sidebar className="border-r bg-admin-sidebar">
      <SidebarContent className="bg-admin-sidebar">
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <img src="/logouk.png" alt="UKBusGO" className="w-16 h-16 object-contain" />
            {!collapsed && (
              <div className="text-admin-sidebar-foreground">
                <h2 className="font-bold text-lg">UKBusGO</h2>
                <p className="text-xs opacity-70">Interface Administrateur</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-admin-sidebar-foreground/70 px-6 py-2">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent className="px-3">
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                        "text-admin-sidebar-foreground/70 hover:text-admin-sidebar-foreground",
                        "hover:bg-white/10",
                        isActive(item.url) && "bg-financial text-financial-foreground font-medium"
                      )}
                    >
                      <item.icon className="w-5 h-5" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* User section */}
        <div className="mt-auto p-3 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2 text-admin-sidebar-foreground/70">
            <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium">A</span>
            </div>
            {!collapsed && (
              <div className="flex-1">
                <p className="text-sm font-medium text-admin-sidebar-foreground">Admin</p>
                <p className="text-xs opacity-70">admin@ticketsys.com</p>
              </div>
            )}
          </div>
          {!collapsed && (
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 text-admin-sidebar-foreground/70 hover:text-admin-sidebar-foreground hover:bg-white/10 mt-2"
              onClick={() => {
                localStorage.removeItem("isAdminAuthenticated");
                window.location.href = "/";
              }}
            >
              <LogOut className="w-4 h-4" />
              Déconnexion
            </Button>
          )}
        </div>
      </SidebarContent>
    </Sidebar>
  );
}