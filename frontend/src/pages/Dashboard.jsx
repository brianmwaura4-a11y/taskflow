import { useState } from "react";
import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import StatsSection from "../components/StatsSection";
import ProductivityCard from "../components/ProductivityCard";
import RecentTasks from "../components/RecentTasks";
import QuickAddTask from "../components/QuickAddTask";
import MobileHeader from "../components/MobileHeader";

function Dashboard() {
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="flex min-h-screen flex-col bg-[#F8F7FC] lg:flex-row">
            <Sidebar />

            <MobileHeader />

            <main className="min-w-0 flex-1 space-y-6 p-5 sm:space-y-8 sm:p-8">
                <DashboardHeader
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                />

                <StatsSection />

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                    <div className="space-y-6">
                        <ProductivityCard />
                        <RecentTasks searchTerm={searchTerm} />
                    </div>

                    <QuickAddTask />
                </div>
            </main>
        </div>
    );
}

export default Dashboard;
