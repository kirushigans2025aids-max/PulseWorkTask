import { useState, useEffect } from "react";


function Tasks() {

const [tasks, setTasks] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {

const fetchTasks = async () => {

try {

const response = await fetch(
"https://jsonplaceholder.typicode.com/todos"
);

if (!response.ok) {
throw new Error("Failed to fetch tasks");
}

const data = await response.json();

setTasks(data);

} catch (error) {

setError(error.message);

} finally {

setLoading(false);

}

};

fetchTasks();

}, []);

if (loading) {
return <h2>Loading tasks...</h2>;
}

if (error) {
return <p className="text-red-600">{error}</p>;
}

return (
<div>

<h1 className="text-3xl font-bold mb-6">
My Tasks
</h1>

<div className="bg-white rounded shadow-sm overflow-x-auto">

<table className="w-full text-left">

<thead className="bg-gray-200">
<tr>
<th className="p-4">ID</th>
<th className="p-4">Task Title</th>
<th className="p-4">Status</th>
</tr>
</thead>

<tbody>

{tasks.map((task) => (

<tr key={task.id} className="border-t">

<td className="p-4">
{task.id}
</td>

<td className="p-4">
{task.title}
</td>

<td className="p-4">

{task.completed ? (
<span className="text-green-600">
Completed
</span>
) : (
<span className="text-orange-600">
Pending
</span>
)}

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>
);
}

export default Tasks;