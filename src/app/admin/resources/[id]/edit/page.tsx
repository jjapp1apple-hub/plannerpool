import { createClient } from "@/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import { updateResource } from "@/app/actions/resources";
import ResourceForm from "@/components/ResourceForm";

export default async function EditResourcePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "platform_admin") redirect("/dashboard");

  const [{ data: resource }, { data: subjects }] = await Promise.all([
    supabase
      .from("resources")
      .select("*, subjects(name, slug)")
      .eq("id", id)
      .single(),
    supabase.from("subjects").select("name, slug").order("name"),
  ]);

  if (!resource) notFound();

  const subjectData = Array.isArray(resource.subjects)
    ? resource.subjects[0]
    : resource.subjects;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Edit Resource</h1>
      <ResourceForm
        subjects={subjects ?? []}
        action={updateResource}
        defaultValues={{
          id: resource.id,
          title: resource.title,
          description: resource.description,
          subject_slug: subjectData?.slug,
          year_level: resource.year_level,
          topic: resource.topic,
          resource_type: resource.resource_type,
          curriculum_codes: resource.curriculum_codes,
          file_url_low: resource.file_url_low,
          file_url_mid: resource.file_url_mid,
          file_url_high: resource.file_url_high,
          is_published: resource.is_published,
        }}
      />
    </div>
  );
}
