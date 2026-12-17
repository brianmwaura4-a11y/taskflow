import Sidebar from "../components/Sidebar";

function Dashboard() {
    return (
        <div className="flex min-h-screen bg-[#F8F7FC]">
            <Sidebar />

            <main className="flex-1 p-8">
                <h1 className="text-2xl font-bold text-[#252238]">
                    Welcome back!
                </h1>

                <p className="mt-2 text-sm text-[#8B8798]">
                    Here's what's happening with your tasks today.
                </p>
            </main>
        </div>
    );
}

export default Dashboard;