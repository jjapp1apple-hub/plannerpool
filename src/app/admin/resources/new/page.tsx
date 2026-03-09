import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { createResource } from "@/app/actions/resources";
import ResourceForm from "@/components/ResourceForm";

export default async function NewResourcePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "platform_admin") redirect("/dashboard");

  const { data: subjects } = await supabase
    .from("subjects")
    .select("name, slug")
    .order("name");

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Add New Resource</h1>
      <ResourceForm subjects={subjects ?? []} action={createResource} />
    </div>
  );
}
