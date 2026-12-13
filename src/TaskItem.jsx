function TaskItem({ task, onDelete, onToggle }) {
    return (
        <li className={task.isCompleted ? "done" : ""}>
            {task.text}
            <button onClick={() => onDelete(task.id)}>Delete</button>
            <input type="checkbox" checked={task.isCompleted} onChange={() => onToggle(task.id)} />
        </li>
    )
}
export default TaskItem;
