import { useState } from "react";
function TaskForm({onAdd}) {
    const [enterTask, setEnterTask] = useState("")
    function handlesubmit(event) {
        event.preventDefault()
        const cleanInput = enterTask.trim()
        if (cleanInput === "") {
            return
        }
        onAdd(cleanInput)
        setEnterTask("")
    }
    return (
        <form className="TaskForm" onSubmit={handlesubmit}>
            <label htmlFor="enterTask">Enter your task : </label>
            <input  id="enterTask" value={enterTask} onChange={(e) => setEnterTask(e.target.value)} />
            <button type="submit">Add task</button>        
            </form>
)}
export default TaskForm;

