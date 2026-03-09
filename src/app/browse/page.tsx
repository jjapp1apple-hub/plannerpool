import { createClient } from "@/lib/supabase/server";
import BrowseClient from "./BrowseClient";

export default async function BrowsePage() {
  const supabase = await createClient();

  const { data: resources } = await supabase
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

  return <BrowseClient resources={resources ?? []} subjects={subjects ?? []} />;
}
