import TaskCard from "./TaskCard";

function TaskList(){
    const tasks = [
        {
            id:1,
            name:"title1",
            message:"title 1 is show",
            age:20,
        },
        {
            id:2,
            name:"title2",
            message:"title 2 is show",
            age:21,
        },
        {
            id:3,
            name:"title3",
            message:"title 3 is show",
            age:22,
        },
    ]
    return(
        <>
        <h1>Task List:</h1>
        {tasks.map((task)=>(
            <TaskCard
            key={task.id}
            name={task.name}
            message={task.message}
            age={task.age}
            />
        ))}
        </>
    )
}

export default TaskList;