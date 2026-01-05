import { redirect } from "next/navigation";
import { createServerSupabase } from "../../../lib/supabase/server";
import { createTask, toggleTaskDone } from "./actions";

export default async function TasksPage() {
  const supabase = createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/app/tasks");
  }

  const { data: tasks } = await supabase
    .from("tasks")
    .select("id,title,status,created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Tasks</h1>
        <p className="text-sm text-zinc-600">
          Track assignments, exams, and study work.
        </p>
      </div>

      <form action={createTask} className="space-y-3">
        <label className="block text-sm font-medium">
          Title
          <input
            name="title"
            type="text"
            required
            placeholder="Finish chapter 5 notes"
            className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400"
          />
        </label>
        <button
          type="submit"
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Add task
        </button>
      </form>

      <div className="space-y-3">
        {!tasks?.length ? (
          <p className="rounded-lg border border-dashed border-zinc-200 bg-white p-4 text-sm text-zinc-500">
            No tasks yet. Add your first one above.
          </p>
        ) : null}

        {tasks?.map((task) => {
          const isDone = task.status === "done";
          return (
            <div
              key={task.id}
              className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-3"
            >
              <div>
                <div
                  className={`text-sm font-medium ${
                    isDone ? "text-zinc-400 line-through" : "text-zinc-900"
                  }`}
                >
                  {task.title}
                </div>
                <div className="text-xs text-zinc-400">
                  {isDone ? "Done" : "Todo"}
                </div>
              </div>
              <form action={toggleTaskDone}>
                <input type="hidden" name="taskId" value={task.id} />
                <input
                  type="hidden"
                  name="nextStatus"
                  value={isDone ? "todo" : "done"}
                />
                <button
                  type="submit"
                  className="rounded-lg border border-zinc-200 px-3 py-2 text-xs text-zinc-600"
                >
                  {isDone ? "Undo" : "Done"}
                </button>
              </form>
            </div>
          );
        })}
      </div>
    </section>
  );
}
