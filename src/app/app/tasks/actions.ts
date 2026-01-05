"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabase } from "../../../lib/supabase/server";

export async function createTask(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  if (!title) {
    return;
  }

  const supabase = createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return;
  }

  await supabase.from("tasks").insert({
    title,
    user_id: user.id,
  });

  revalidatePath("/app/tasks");
}

export async function toggleTaskDone(formData: FormData) {
  const taskId = String(formData.get("taskId") || "");
  const nextStatus = String(formData.get("nextStatus") || "todo");

  if (!taskId) {
    return;
  }

  const supabase = createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return;
  }

  await supabase
    .from("tasks")
    .update({ status: nextStatus })
    .eq("id", taskId)
    .eq("user_id", user.id);

  revalidatePath("/app/tasks");
}
