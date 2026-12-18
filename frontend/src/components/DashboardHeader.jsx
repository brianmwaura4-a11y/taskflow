import { Search, Bell, CircleUserRound, } from "lucide-react";

function DashboardHeader({
    searchTerm = "",
    onSearchChange = () => {},
}) {
    return (
        <header className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
                <h1 className="text-2xl font-bold text-[#252238]">
                    Welcome back!
                </h1>

                <p className="mt-2 text-sm text-[#8B8798]">
                    Here's what's happening with your tasks today.
                </p>
            </div>

            <div className="flex w-full items-center gap-3 sm:gap-4 lg:w-auto">
                <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-gray-100 bg-white px-4 py-3 lg:w-80">
                    <Search size={20} className="text-[#8B8798]" />
                    
                    <input
                      type="search"
                      placeholder="Search your tasks..."
                      aria-label="Search your tasks"
                      value={searchTerm}
                      onChange={(event) => onSearchChange(event.target.value)}
                      className="w-full bg-transparent text-sm text-[#252238] outline-none placeholder:text-[#8B8798]"
                    />
                </div>

                <button
                  type="button"
                  aria-label="Notifications"
                  className="rounded-xl bg-white p-3 text-[#8B8798] transition-colors hover:bg-purple-50 hover:text-purple-700"
                >
                    <Bell size={20} />
                </button>

                <button
                  type="button"
                  aria-label="My profile"
                  className="flex items-center gap-2 rounded-xl bg-white p-3 text-[#8B8798] transition-colors hover:bg-purple-50"
                >
                    <CircleUserRound size={22} />
                </button>
            </div>
        </header>
    );
}

export default DashboardHeader;
