import { NavLink, Outlet } from "react-router-dom";


function Layout() {
return (
<div className="flex min-h-screen bg-gray-100">

<aside className="w-60 bg-gray-900 text-white p-5">

<h1 className="text-2xl font-bold mb-8">
Task Manager
</h1>

<nav className="space-y-3">

<NavLink
to="/"
end
className={({ isActive }) =>
isActive
? "block bg-blue-600 p-3 rounded"
: "block p-3 hover:bg-gray-700 rounded"
}
>
Home
</NavLink>

<NavLink
to="/tasks"
className={({ isActive }) =>
isActive
? "block bg-blue-600 p-3 rounded"
: "block p-3 hover:bg-gray-700 rounded"
}
>
Tasks
</NavLink>

</nav>

</aside>

<main className="flex-1 p-8">
<Outlet />
</main>

</div>
);
}

export default Layout;