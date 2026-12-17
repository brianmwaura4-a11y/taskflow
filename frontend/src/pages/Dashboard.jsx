import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import StatsSection from "../components/StatsSection";
import ProductivityCard from "../components/ProductivityCard";
import RecentTasks from "../components/RecentTasks";
import QuickAddTask from "../components/QuickAddTask";

function Dashboard() {
    return (
        <div className="flex min-h-screen bg-[#F8F7FC]">
            <Sidebar />

            <main className="min-w-0 flex-1 space-y-8 p-8">
                <DashboardHeader />

                <StatsSection />

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                    <div className="space-y-6">
                        <ProductivityCard />
                        <RecentTasks />
                    </div>

                    <QuickAddTask />
                </div>
            </main>
        </div>
    );
}

export default Dashboard;