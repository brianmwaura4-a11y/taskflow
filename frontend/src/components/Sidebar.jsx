import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    ListTodo,
    Star,
    CheckCircle,
    Tags,
    Settings,
    LogOut,
} from "lucide-react";

const navigationItems = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/" },
    { label: "My Tasks", icon: ListTodo, path: "/tasks" },
    { label: "Important", icon: Star, path: "/important" },
    { label: "Completed", icon: CheckCircle, path: "/completed" },
    { label: "Categories", icon: Tags, path: "/categories" },
];

function Sidebar() {
    return (
        <aside className="hidden h-screen w-64 shrink-0 flex-col border-r border-gray-100 bg-white px-6 py-8 lg:flex">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-purple-700">
                    TaskFlow
                </h1>

                <p className="mt-1 text-xs text-gray-500">
                    Organize your day. Achieve your goals.
                </p>
            </div>

            <nav className="mt-12 flex-1 space-y-2">
                {navigationItems.map(({ label, icon: Icon, path }) => (
                    <NavLink
                      key={label}
                      to={path}
                      end={path === "/"}
                      className={({ isActive }) =>`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-purple-100 text-purple-700"
                          : "text-gray-500 hover:bg-purple-50 hover:text-purple-700"}`}>
                        <Icon size={20} />
                        {label}
                    </NavLink>
                ))}
            </nav>

            <div className="border-t border-gray-100 pt-6">
                <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-500 hover:bg-gray-50">
                    <Settings size={20} />
                    Settings
                </button>

                <button className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-500 hover:bg-red-50 hover:text-red-500">
                    <LogOut size={20} />
                    Log out
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
