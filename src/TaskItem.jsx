function TaskItem({ task, onDelete, onToggle }) {
    return (
        <li className={task.isCompleted ? "done" : ""}>
            {task.text}
            <button className="taskItemButton" onClick={() => onDelete(task.id)}>Delete</button>
            <input className="checkboxInput" type="checkbox" checked={task.isCompleted} onChange={() => onToggle(task.id)} />
        </li>
    )
}
export default TaskItem;
