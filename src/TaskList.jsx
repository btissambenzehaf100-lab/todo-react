import TaskItem from './TaskItem'
function TaskList({ tasks, onDelete }) {
    return (
        <>
        <p>{tasks.length} tasks</p>
        <ul>
            {tasks.map(task =>  
            <TaskItem key={task.id} task={task} onDelete={onDelete}/>
            )}
        </ul>

        </>
    )
}
export default TaskList;
