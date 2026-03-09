import { createPublicClient } from "@/lib/supabase/public";
import BrowseClient from "./BrowseClient";

export default async function BrowsePage() {
  const supabase = createPublicClient();

  const { data: resources, error: resourcesError } = await supabase
    .from("resources")
    .select(`
      id,
      title,
      description,
      year_level,
      topic,
      resource_type,
      subjects (name, slug),
      reviews (rating)
    `)
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  const { data: subjects } = await supabase
    .from("subjects")
    .select("name, slug")
    .order("name");

  if (resourcesError) {
    console.error("Browse page error:", resourcesError);
  }

  return <BrowseClient resources={resources ?? []} subjects={subjects ?? []} />;
}
