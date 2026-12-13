import './App.css'
import { useState } from 'react'
import TaskForm from './TaskForm'
import TaskList from './TaskList'
const startingTasks =[
    { id: 1, text: "task 1", isCompleted: true },
    { id: 2, text: "task 2", isCompleted: false },
    { id: 3, text: "task 3", isCompleted: true },
  ]
function App() {
  const [tasks, setTasks] = useState(startingTasks)
  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text: text,
      isCompleted:false,
    }
    setTasks([...tasks, newTask])
  }
  function deleteTask(idDeleteTask){
    setTasks(tasks.filter(task => task.id !== idDeleteTask))
  }
  return (
    <>
      <h1>todo react</h1>
      <TaskList tasks={tasks} onDelete={deleteTask} />
      <TaskForm onAdd={addTask} />
    </>
  )
}
export default App
