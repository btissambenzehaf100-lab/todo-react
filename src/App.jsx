import "./App.css";
import { useState, useEffect } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTask = localStorage.getItem("tasks");
      return savedTask ? JSON.parse(savedTask) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text: text,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }

  function deleteTask(idDeleteTask) {
    setTasks(tasks.filter((task) => task.id !== idDeleteTask));
  }

  function toggleTask(idIsCompleted) {
    setTasks(
      tasks.map((task) =>
        task.id === idIsCompleted
          ? { ...task, isCompleted: !task.isCompleted }
          : task,
      ),
    );
  }
  return (
    <div>
      <h1>To Do List</h1>
      <TaskList tasks={tasks} onDelete={deleteTask} onToggle={toggleTask} />
      <TaskForm onAdd={addTask} />
    </div>
  );
}
export default App;
