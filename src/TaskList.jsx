import TaskItem from './TaskItem'
function TaskList({ tasks, onDelete, onToggle }) {
    return (
        <>
        <p>{tasks.length} tasks</p>
        <ul className='TaskList'>
            {tasks.map(task =>  
            <TaskItem key={task.id} task={task} onDelete={onDelete} onToggle={onToggle} />
            )}
        </ul>

        </>
    )
}
export default TaskList;
