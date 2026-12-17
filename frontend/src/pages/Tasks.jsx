import { useState } from "react";
import Sidebar from "../components/Sidebar";
import MobileHeader from "../components/MobileHeader";
import DashboardHeader from "../components/DashboardHeader";
import TaskList from "../components/TaskList";
import { sampleTasks } from "../data/tasks";

function Tasks() {
    const [tasks, setTasks] = useState(sampleTasks);

    function handleToggle(taskId) {
        setTasks((currentTasks) => currentTasks.map((task) =>
            task.id === taskId ? {...task, completed: !task.completed} : task));
    }

    function handleEdit(task) {
        console.log("Edit task:", task);
    }

    function handleDelete(taskId) {
        setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
    }

    return (
        <div className="flex min-h-screen flex-col bg-[#F8F7FC] lg:flex-row">
            <Sidebar />

            <MobileHeader />

            <main className="min-w-0 flex-1 space-y-6 p-5 sm:space-y-8 sm:p-8">
                <DashboardHeader />

                <section>
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-[#252238]">
                            My Tasks
                        </h2>

                        <p className="mt-2 text-sm text-[#8B8798]">
                            Manage and organize all your tasks in one place.
                        </p>
                    </div>

                    <TaskList
                      tasks={tasks}
                      onToggle={handleToggle}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                </section>
            </main>
        </div>
    );
}

export default Tasks;
