"use client";

import { useEffect, useMemo, useState } from "react";

type Task = {
  id: string;
  title: string;
  category: string;
  deadline: string;
  notes: string;
  completed: boolean;
  createdAt: number;
};

type SortOption = "deadline" | "category" | "completed" | "created";

const categories = [
  "University",
  "Bills",
  "Documents",
  "Work",
  "Health",
  "Personal",
];

function daysLeft(date: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const deadline = new Date(date);
  deadline.setHours(0, 0, 0, 0);

  return Math.ceil(
    (deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
}

function formatDate(date: Date) {
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return date.toLocaleDateString("en-US", options);
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState<SortOption>("deadline");
  const [formError, setFormError] = useState("");

  const [form, setForm] = useState({
    title: "",
    category: "Personal",
    deadline: "",
    notes: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("shomoy_tasks");

    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("shomoy_tasks", JSON.stringify(tasks));
  }, [tasks]);

  function resetForm() {
    setForm({
      title: "",
      category: "Personal",
      deadline: "",
      notes: "",
    });
    setFormError("");
    setEditingId(null);
  }

  function openEditForm(task: Task) {
    setForm({
      title: task.title,
      category: task.category,
      deadline: task.deadline,
      notes: task.notes,
    });
    setEditingId(task.id);
    setShowForm(true);
    setFormError("");
  }

  function addOrUpdateTask(e: React.FormEvent) {
    e.preventDefault();

    if (!form.title.trim()) {
      setFormError("Task title is required");
      return;
    }

    if (!form.deadline) {
      setFormError("Deadline is required");
      return;
    }

    setFormError("");

    if (editingId) {
      // Update existing task
      setTasks((prev) =>
        prev.map((task) =>
          task.id === editingId
            ? {
                ...task,
                title: form.title,
                category: form.category,
                deadline: form.deadline,
                notes: form.notes,
              }
            : task
        )
      );
    } else {
      // Add new task
      const newTask: Task = {
        id: crypto.randomUUID(),
        title: form.title,
        category: form.category,
        deadline: form.deadline,
        notes: form.notes,
        completed: false,
        createdAt: Date.now(),
      };

      setTasks((prev) => [newTask, ...prev]);
    }

    resetForm();
    setShowForm(false);
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function closeModal() {
    setShowForm(false);
    resetForm();
  }

  const filteredTasks = useMemo(() => {
    let filtered = tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.notes.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || task.category === filter;

      return matchesSearch && matchesFilter;
    });

    // Sort tasks
    filtered.sort((a, b) => {
      switch (sort) {
        case "deadline":
          return (
            new Date(a.deadline).getTime() -
            new Date(b.deadline).getTime()
          );
        case "category":
          return a.category.localeCompare(b.category);
        case "completed":
          return (a.completed ? 1 : 0) - (b.completed ? 1 : 0);
        case "created":
          return b.createdAt - a.createdAt;
        default:
          return 0;
      }
    });

    return filtered;
  }, [tasks, search, filter, sort]);

  const overdue = tasks.filter(
    (task) => daysLeft(task.deadline) < 0 && !task.completed
  );

  const today = tasks.filter(
    (task) => daysLeft(task.deadline) === 0 && !task.completed
  );

  const upcoming = tasks.filter(
    (task) => daysLeft(task.deadline) > 0 && !task.completed
  );

  const currentDate = formatDate(new Date());

  return (
    <main className="min-h-screen bg-[#f7f8fc] text-gray-900">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div>
            <h1 className="text-2xl font-black tracking-tight">
              ⏰ Shomoy
            </h1>
            <p className="text-sm text-gray-500">
              Your personal life secretary
            </p>
          </div>

          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="rounded-xl bg-black px-4 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors"
            aria-label="Add new reminder"
          >
            + Add reminder
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8">
        {/* Hero */}
        <section className="mb-8">
          <p className="text-sm font-medium text-gray-500">
            {currentDate}
          </p>

          <h2 className="mt-1 text-3xl font-black">
            Good morning 👋
          </h2>

          <p className="mt-2 text-gray-500">
            Here's what needs your attention.
          </p>
        </section>

        {/* Stats */}
        <section className="grid gap-4 sm:grid-cols-3" aria-label="Task statistics">
          <StatCard
            title="Overdue"
            value={overdue.length}
            icon="🔴"
          />

          <StatCard
            title="Today"
            value={today.length}
            icon="🟠"
          />

          <StatCard
            title="Upcoming"
            value={upcoming.length}
            icon="🟢"
          />
        </section>

        {/* Search and Filters */}
        <section className="mt-8" aria-label="Search and filter controls">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your reminders..."
            className="w-full rounded-2xl border bg-white px-5 py-4 outline-none focus:border-black focus:ring-2 focus:ring-black/10"
            aria-label="Search reminders"
          />

          <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
            {["All", ...categories].map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors ${
                  filter === category
                    ? "bg-black text-white"
                    : "bg-white text-gray-600 border hover:border-gray-400"
                }`}
                aria-pressed={filter === category}
                aria-label={`Filter by ${category}`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-3">
            <label htmlFor="sort-select" className="text-sm font-medium text-gray-600">
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="rounded-xl border bg-white px-4 py-2 text-sm outline-none focus:border-black focus:ring-2 focus:ring-black/10"
            >
              <option value="deadline">Deadline</option>
              <option value="category">Category</option>
              <option value="completed">Completion Status</option>
              <option value="created">Date Created</option>
            </select>
          </div>
        </section>

        {/* Tasks */}
        <section className="mt-6" aria-label="Task list">
          {filteredTasks.length === 0 ? (
            <div className="rounded-3xl border bg-white p-12 text-center">
              <div className="text-5xl">📭</div>

              <h3 className="mt-4 text-xl font-bold">
                Nothing here yet
              </h3>

              <p className="mt-2 text-gray-500">
                Add your first reminder and let Shomoy remember it.
              </p>

              <button
                onClick={() => {
                  resetForm();
                  setShowForm(true);
                }}
                className="mt-5 rounded-xl bg-black px-5 py-3 font-semibold text-white hover:bg-gray-800 transition-colors"
              >
                Add your first reminder
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredTasks.map((task) => {
                const remaining = daysLeft(task.deadline);

                return (
                  <div
                    key={task.id}
                    className={`rounded-2xl border bg-white p-5 shadow-sm transition-opacity ${
                      task.completed ? "opacity-50" : ""
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <button
                        onClick={() => toggleTask(task.id)}
                        className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          task.completed
                            ? "bg-black text-white"
                            : "bg-white hover:border-gray-400"
                        }`}
                        aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
                        role="checkbox"
                        aria-checked={task.completed}
                      >
                        {task.completed ? "✓" : ""}
                      </button>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3
                            className={`font-bold ${
                              task.completed
                                ? "line-through text-gray-500"
                                : ""
                            }`}
                          >
                            {task.title}
                          </h3>

                          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium">
                            {task.category}
                          </span>
                        </div>

                        {task.notes && (
                          <p className="mt-2 text-sm text-gray-500">
                            {task.notes}
                          </p>
                        )}

                        <div className="mt-3 flex flex-wrap gap-3 text-sm">
                          <span>📅 {task.deadline}</span>

                          {!task.completed && (
                            <span
                              className={
                                remaining < 0
                                  ? "font-semibold text-red-600"
                                  : remaining === 0
                                  ? "font-semibold text-orange-600"
                                  : "text-gray-500"
                              }
                            >
                              {remaining < 0
                                ? `${Math.abs(
                                    remaining
                                  )} days overdue`
                                : remaining === 0
                                ? "Due today"
                                : `${remaining} days left`}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditForm(task)}
                          className="text-gray-400 hover:text-blue-500 transition-colors"
                          aria-label={`Edit ${task.title}`}
                        >
                          ✏️
                        </button>

                        <button
                          onClick={() => deleteTask(task.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                          aria-label={`Delete ${task.title}`}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Modal */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 id="modal-title" className="text-2xl font-black">
                  {editingId ? "Edit reminder" : "Add reminder"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {editingId
                    ? "Update your reminder details."
                    : "Tell Shomoy what you don't want to forget."}
                </p>
              </div>

              <button
                onClick={closeModal}
                className="text-xl hover:text-gray-600 transition-colors"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            {formError && (
              <div
                className="mt-4 rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-700"
                role="alert"
              >
                {formError}
              </div>
            )}

            <form onSubmit={addOrUpdateTask} className="mt-6 space-y-4">
              <div>
                <label htmlFor="title-input" className="block text-sm font-medium mb-2">
                  Task title *
                </label>
                <input
                  id="title-input"
                  placeholder="What do you need to do?"
                  value={form.title}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      title: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  aria-required="true"
                />
              </div>

              <div>
                <label htmlFor="category-select" className="block text-sm font-medium mb-2">
                  Category
                </label>
                <select
                  id="category-select"
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                >
                  {categories.map((category) => (
                    <option key={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="deadline-input" className="block text-sm font-medium mb-2">
                  Deadline *
                </label>
                <input
                  id="deadline-input"
                  type="date"
                  value={form.deadline}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      deadline: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                  aria-required="true"
                />
              </div>

              <div>
                <label htmlFor="notes-input" className="block text-sm font-medium mb-2">
                  Notes (optional)
                </label>
                <textarea
                  id="notes-input"
                  placeholder="Any additional details..."
                  value={form.notes}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      notes: e.target.value,
                    })
                  }
                  className="min-h-24 w-full rounded-xl border px-4 py-3 outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-black py-3 font-bold text-white hover:bg-gray-800 transition-colors"
                >
                  {editingId ? "Update reminder" : "Save reminder"}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 rounded-xl border border-gray-300 py-3 font-bold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: string;
}) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <div className="text-2xl" aria-hidden="true">
        {icon}
      </div>

      <p className="mt-3 text-sm text-gray-500">
        {title}
      </p>

      <p className="mt-1 text-3xl font-black">
        {value}
      </p>
    </div>
  );
}
