import { useState } from "react";
import { TaskContext } from "./taskContext";
import { sampleTasks } from "../data/tasks";

export function TaskProvider({ children }) {
    const [tasks, setTasks] = useState(sampleTasks);

    function addTask(task) {
        const newTask = {
            ...task,
            id: Date.now(),
            completed: false,
            important: false,
        };
        setTasks((currentTasks) => [...currentTasks, newTask]);
    }

    function toggleTask(taskId) {
        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === taskId ? {...task, completed: !task.completed } : task
            )
        );
    }

    function toggleImportant(taskId) {
        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === taskId
                  ? { ...task, important: !task.important }
                  : task
            )
        );
    }

    function deleteTask(taskId) {
        setTasks((currentTasks) => 
            currentTasks.filter((task) => task.id !== taskId)
        );
    }

    function updateTask(updatedTask) {
        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === updatedTask.id ? updatedTask : task
            )
        );
    }

    return (
        <TaskContext.Provider value={{ tasks, addTask, toggleTask, toggleImportant, deleteTask, updateTask }}>
            {children}
        </TaskContext.Provider>
    );
}
