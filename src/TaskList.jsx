import TaskItem from './TaskItem'
function TaskList({ tasks }) {
    return (
        <>
        <p>{tasks.length} tasks</p>
        <ul>
            {tasks.map(task =>  <TaskItem key={task.id} task={task} />)}
        </ul>
        </>
    )
}
export default TaskList;
