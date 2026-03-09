"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function togglePublished(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get("id") as string;
  const current = formData.get("current") === "true";

  await supabase
    .from("resources")
    .update({ is_published: !current })
    .eq("id", id);

  revalidatePath("/admin");
}

export async function createResource(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const subjectSlug = formData.get("subject_slug") as string;
  const { data: subject } = await supabase
    .from("subjects")
    .select("id")
    .eq("slug", subjectSlug)
    .single();

  const curriculumRaw = formData.get("curriculum_codes") as string;
  const curriculumCodes = curriculumRaw
    ? curriculumRaw.split(",").map((c) => c.trim()).filter(Boolean)
    : [];

  const { error } = await supabase.from("resources").insert({
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    subject_id: subject?.id ?? null,
    year_level: parseInt(formData.get("year_level") as string) || null,
    topic: formData.get("topic") as string,
    resource_type: formData.get("resource_type") as string,
    curriculum_codes: curriculumCodes,
    file_url_low: formData.get("file_url_low") as string || null,
    file_url_mid: formData.get("file_url_mid") as string || null,
    file_url_high: formData.get("file_url_high") as string || null,
    is_published: formData.get("is_published") === "true",
    created_by: user.id,
    version_number: 1,
  });

  if (error) return { error: error.message };

  revalidatePath("/admin");
  revalidatePath("/browse");
  redirect("/admin");
}

export async function updateResource(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get("id") as string;

  const subjectSlug = formData.get("subject_slug") as string;
  const { data: subject } = await supabase
    .from("subjects")
    .select("id")
    .eq("slug", subjectSlug)
    .single();

  const curriculumRaw = formData.get("curriculum_codes") as string;
  const curriculumCodes = curriculumRaw
    ? curriculumRaw.split(",").map((c) => c.trim()).filter(Boolean)
    : [];

  const { error } = await supabase.from("resources").update({
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    subject_id: subject?.id ?? null,
    year_level: parseInt(formData.get("year_level") as string) || null,
    topic: formData.get("topic") as string,
    resource_type: formData.get("resource_type") as string,
    curriculum_codes: curriculumCodes,
    file_url_low: formData.get("file_url_low") as string || null,
    file_url_mid: formData.get("file_url_mid") as string || null,
    file_url_high: formData.get("file_url_high") as string || null,
    is_published: formData.get("is_published") === "true",
  }).eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/admin");
  revalidatePath("/browse");
  revalidatePath(`/resource/${id}`);
  redirect("/admin");
}
