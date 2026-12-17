import Sidebar from "../components/Sidebar";
import MobileHeader from "../components/MobileHeader";
import DashboardHeader from "../components/DashboardHeader";

function Tasks() {
    return (
        <div className="flex min-h-screen flex-col bg-[#F8F7FC] lg:flex-row">
            <Sidebar />

            <MobileHeader />

            <main className="min-w-0 flex-1 space-y-6 sm:p-8">
                <DashboardHeader />

                <section>
                    <div>
                        <h2 className="text-2xl font-bold text-[#252238]">
                            My Tasks
                        </h2>

                        <p className="mt-2 text-sm text-[#8B8798]">
                            Manage and organize all your tasks in one place.
                        </p>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Tasks;
