import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  ListTodo,
  CalendarDays,
  Settings,
  Search,
  Plus,
  CheckCircle,
  Clock,
  Trash2,
  Menu
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Study");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Get tasks from Node.js
  async function loadTasks() {
    try {
      const response = await fetch("/api/tasks");
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Unable to load tasks", error);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  
  async function addTask(event) {
    event.preventDefault();

    if (!title.trim()) return;

    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          category,
          priority
        })
      });

      if (!response.ok) throw new Error("Could not add task");

      setTitle("");
      await loadTasks();
    } catch (error) {
      alert("Unable to add task.");
    }
  }

  
  async function toggleTask(id) {
    await fetch(`/api/tasks/${id}`, {
      method: "PATCH"
    });

    loadTasks();
  }

  
  async function deleteTask(id) {
    if (!window.confirm("Delete this task?")) return;

    await fetch(`/api/tasks/${id}`, {
      method: "DELETE"
    });

    loadTasks();
  }

  
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;
  const progress = total
    ? Math.round((completed / total) * 100)
    : 0;

  // Search and filter
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && !task.completed) ||
      (filter === "Completed" && task.completed);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-slate-100 md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-slate-950 p-5 text-white md:min-h-screen md:w-64">

        <h1 className="mb-8 text-2xl font-bold">
          TaskFlow
        </h1>

        <nav className="space-y-3">
          <a href="#dashboard" className="flex items-center gap-3 rounded-lg bg-blue-600 p-3">
            <LayoutDashboard size={19} />
            Dashboard
          </a>

          <a href="#tasks" className="flex items-center gap-3 rounded-lg p-3 text-slate-300 hover:bg-slate-800">
            <ListTodo size={19} />
            My Tasks
          </a>

          <a href="#add-task" className="flex items-center gap-3 rounded-lg p-3 text-slate-300 hover:bg-slate-800">
            <CalendarDays size={19} />
            Add Task
          </a>

          <a href="#settings" className="flex items-center gap-3 rounded-lg p-3 text-slate-300 hover:bg-slate-800">
            <Settings size={19} />
            Settings
          </a>
        </nav>

        <p className="mt-12 text-sm text-slate-400">
          Organize your day. Achieve your goals.
        </p>

      </aside>

      {/* Main area */}
      <main className="min-w-0 flex-1 p-5 md:p-8">

        {/* Navbar */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              My Dashboard
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Welcome back! Manage your tasks here.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-slate-400" size={18} />

              <Input
                placeholder="Search tasks..."
                value={search}
                onChange={event => setSearch(event.target.value)}
                className="w-44 bg-white pl-10 md:w-64"
              />
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
              S
            </div>
          </div>

        </header>

        {/* Summary cards */}
        <section id="dashboard" className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Tasks"
            value={total}
            icon={<ListTodo size={22} />}
            color="text-blue-600"
          />

          <StatCard
            title="Completed"
            value={completed}
            icon={<CheckCircle size={22} />}
            color="text-green-600"
          />

          <StatCard
            title="Pending"
            value={pending}
            icon={<Clock size={22} />}
            color="text-orange-600"
          />

          <StatCard
            title="Progress"
            value={`${progress}%`}
            icon={<LayoutDashboard size={22} />}
            color="text-purple-600"
          />

        </section>

        {/* Progress */}
        <Card className="mb-8 border-none shadow-sm">
          <CardContent className="p-6">

            <div className="mb-3 flex justify-between">
              <h3 className="font-semibold">Overall Progress</h3>
              <span className="font-semibold text-blue-600">
                {progress}%
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-blue-600 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>

          </CardContent>
        </Card>

        {/* Add task */}
        <Card id="add-task" className="mb-8 border-none shadow-sm">
          <CardContent className="p-6">

            <h3 className="mb-5 text-lg font-bold">
              Add New Task
            </h3>

            <form
              onSubmit={addTask}
              className="grid grid-cols-1 gap-4 md:grid-cols-4"
            >

              <Input
                placeholder="Enter task name"
                value={title}
                onChange={event => setTitle(event.target.value)}
                required
              />

              <select
                value={category}
                onChange={event => setCategory(event.target.value)}
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option>Study</option>
                <option>Project</option>
                <option>Personal</option>
                <option>Work</option>
              </select>

              <select
                value={priority}
                onChange={event => setPriority(event.target.value)}
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                <Plus size={18} className="mr-2" />
                Add Task
              </Button>

            </form>

          </CardContent>
        </Card>

        {/* Task list */}
        <Card id="tasks" className="border-none shadow-sm">
          <CardContent className="p-6">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

              <h3 className="text-lg font-bold">
                My Tasks
              </h3>

              <div className="flex gap-2">
                {["All", "Pending", "Completed"].map(item => (
                  <Button
                    key={item}
                    size="sm"
                    variant={filter === item ? "default" : "outline"}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                  </Button>
                ))}
              </div>

            </div>

            <div className="space-y-3">

              {filteredTasks.length === 0 && (
                <p className="py-8 text-center text-slate-500">
                  No tasks found.
                </p>
              )}

              {filteredTasks.map(task => (
                <div
                  key={task.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4"
                >

                  <div className="min-w-0 flex-1">

                    <h4 className={`font-semibold ${task.completed ? "text-slate-400 line-through" : "text-slate-800"}`}>
                      {task.title}
                    </h4>

                    <p className="mt-1 text-sm text-slate-500">
                      {task.category}
                    </p>

                  </div>

                  <Badge
                    variant="outline"
                    className={
                      task.priority === "High"
                        ? "border-red-300 text-red-600"
                        : task.priority === "Medium"
                        ? "border-yellow-300 text-yellow-700"
                        : "border-green-300 text-green-700"
                    }
                  >
                    {task.priority}
                  </Badge>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => toggleTask(task.id)}
                  >
                    {task.completed ? "Undo" : "Complete"}
                  </Button>

                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => deleteTask(task.id)}
                    aria-label="Delete task"
                  >
                    <Trash2 size={18} className="text-red-500" />
                  </Button>

                </div>
              ))}

            </div>

          </CardContent>
        </Card>

        <footer className="py-8 text-center text-sm text-slate-500">
          Plan your work. Complete your goals.
        </footer>

      </main>

    </div>
  );
}


function StatCard({ title, value, icon, color }) {
  return (
    <Card className="border-none shadow-sm">
      <CardContent className="flex items-center justify-between p-5">

        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">
            {value}
          </h3>
        </div>

        <div className={color}>
          {icon}
        </div>

      </CardContent>
    </Card>
  );
}

export default App;