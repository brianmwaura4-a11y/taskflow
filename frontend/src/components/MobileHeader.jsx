import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
    Menu,
    X,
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
    { label: "Complete", icon: CheckCircle, path: "/complete" },
    { label: "Categories", icon: Tags, path: "/categories" },
];

function MobileHeader() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="relative border-b border-gray-100 bg-white px-5 py-4 lg:hidden">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold tracking-tight text-purple-700">
                        TaskFlow
                    </h1>

                    <p className="mt-1 text-xs text-gray-500">
                        Organize your day. Achieve your goals.
                    </p>
                </div>

                <button
                  type="button"
                  aria-label={isOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isOpen}
                  onClick={() => setIsOpen(!isOpen)}
                  className="rounded-xl p-2 text-gray-600 transition-colors hover:bg-purple-50 hover:text-purple-700"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {isOpen && (
                <nav className="absolute left-0 top-full z-50 w-full border-t border-gray-100 bg-white px-5 py-4 shadow-lg">
                    <div className="space-y-2">
                        {navigationItems.map(({ label, icon: Icon, path }) => (
                            <NavLink
                              key={label}
                              to={path}
                              end={path === "/"}
                              onClick={() => setIsOpen(false)}
                              className={({ isActive }) => `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                                isActive ? "bg-purple-100 text-purple-700" : "text-gray-500 hover:bg-purple-50 hover:text-purple-700"
                              }`}
                            >
                                <Icon size={20} />
                                {label}
                            </NavLink>
                        ))}
                    </div>

                    <div className="mt-4 border-t border-gray-100 pt-4">
                        <button
                          type="button"
                          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-500 hover:bg-gray-50"
                        >
                            <Settings size={20} />
                            Settings
                        </button>

                        <button
                          type="button"
                          className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-500 hover:bg-red-50 hover:text-red-500"
                        >
                            <LogOut size={20} />
                            Log out
                        </button>
                    </div>
                </nav>
            )}
        </header>
    );
}

export default MobileHeader;
