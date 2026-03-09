import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { togglePublished } from "@/app/actions/resources";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "platform_admin") redirect("/dashboard");

  const { data: resources } = await supabase
    .from("resources")
    .select("id, title, resource_type, year_level, is_published, created_at, subjects(name)")
    .order("created_at", { ascending: false });

  const published = resources?.filter((r) => r.is_published).length ?? 0;
  const drafts = (resources?.length ?? 0) - published;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-400 text-sm mt-1">Manage all resources and content</p>
        </div>
        <Link
          href="/admin/resources/new"
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          + Add Resource
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="border border-gray-100 rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-gray-900">{resources?.length ?? 0}</div>
          <div className="text-sm text-gray-400 mt-1">Total Resources</div>
        </div>
        <div className="border border-gray-100 rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-green-600">{published}</div>
          <div className="text-sm text-gray-400 mt-1">Published</div>
        </div>
        <div className="border border-gray-100 rounded-xl p-5 text-center">
          <div className="text-3xl font-bold text-yellow-500">{drafts}</div>
          <div className="text-sm text-gray-400 mt-1">Drafts</div>
        </div>
      </div>

      {/* Resource table */}
      <div className="border border-gray-100 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
            <tr>
              <th className="text-left px-5 py-3">Title</th>
              <th className="text-left px-5 py-3">Subject</th>
              <th className="text-left px-5 py-3">Year</th>
              <th className="text-left px-5 py-3">Type</th>
              <th className="text-left px-5 py-3">Status</th>
              <th className="text-left px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {!resources?.length && (
              <tr>
                <td colSpan={6} className="text-center text-gray-400 py-12">
                  No resources yet.{" "}
                  <Link href="/admin/resources/new" className="text-blue-600 hover:underline">
                    Add your first one.
                  </Link>
                </td>
              </tr>
            )}
            {resources?.map((r) => (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="px-5 py-4 font-medium text-gray-800">{r.title}</td>
                <td className="px-5 py-4 text-gray-500">
                  {Array.isArray(r.subjects) ? r.subjects[0]?.name : (r.subjects as { name: string } | null)?.name ?? "—"}
                </td>
                <td className="px-5 py-4 text-gray-500">{r.year_level ? `Year ${r.year_level}` : "—"}</td>
                <td className="px-5 py-4 text-gray-500 capitalize">{r.resource_type}</td>
                <td className="px-5 py-4">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      r.is_published
                        ? "bg-green-50 text-green-600"
                        : "bg-yellow-50 text-yellow-600"
                    }`}
                  >
                    {r.is_published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <form action={togglePublished}>
                      <input type="hidden" name="id" value={r.id} />
                      <input type="hidden" name="current" value={String(r.is_published)} />
                      <button className="text-xs text-blue-600 hover:underline">
                        {r.is_published ? "Unpublish" : "Publish"}
                      </button>
                    </form>
                    <Link
                      href={`/admin/resources/${r.id}/edit`}
                      className="text-xs text-gray-400 hover:text-gray-600"
                    >
                      Edit
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
