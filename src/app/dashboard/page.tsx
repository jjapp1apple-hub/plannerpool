import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/actions/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  const { data: savedResources } = await supabase
    .from("resources")
    .select("id, title, resource_type, subjects(name), year_level")
    .eq("created_by", user.id)
    .order("created_at", { ascending: false })
    .limit(5);

  const isAdmin = profile?.role === "platform_admin";

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {profile?.full_name?.split(" ")[0] ?? "Teacher"} 👋
          </h1>
          <p className="text-gray-400 text-sm mt-1">{user.email}</p>
        </div>
        <form action={logout}>
          <button className="text-sm text-gray-400 hover:text-red-500 transition-colors">
            Log out
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        <Link
          href="/browse"
          className="border border-gray-100 rounded-xl p-6 hover:border-blue-200 hover:bg-blue-50 transition-all group"
        >
          <div className="text-2xl mb-2">📚</div>
          <h3 className="font-semibold text-gray-800 group-hover:text-blue-600">Browse Resources</h3>
          <p className="text-sm text-gray-400 mt-1">Find lesson plans and unit planners</p>
        </Link>

        <Link
          href="/browse"
          className="border border-gray-100 rounded-xl p-6 hover:border-blue-200 hover:bg-blue-50 transition-all group"
        >
          <div className="text-2xl mb-2">⭐</div>
          <h3 className="font-semibold text-gray-800 group-hover:text-blue-600">My Saved Resources</h3>
          <p className="text-sm text-gray-400 mt-1">Resources you&apos;ve bookmarked</p>
        </Link>

        <Link
          href="/pricing"
          className="border border-gray-100 rounded-xl p-6 hover:border-blue-200 hover:bg-blue-50 transition-all group"
        >
          <div className="text-2xl mb-2">💳</div>
          <h3 className="font-semibold text-gray-800 group-hover:text-blue-600">Subscription</h3>
          <p className="text-sm text-gray-400 mt-1">Manage your plan</p>
        </Link>
      </div>

      {isAdmin && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-blue-800">Admin Access</h2>
              <p className="text-sm text-blue-500 mt-1">Manage resources, users and content</p>
            </div>
            <Link
              href="/admin"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Go to Admin Panel
            </Link>
          </div>
        </div>
      )}

      {savedResources && savedResources.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Your Uploaded Resources</h2>
          <div className="space-y-3">
            {savedResources.map((r) => (
              <Link
                key={r.id}
                href={`/resource/${r.id}`}
                className="flex items-center justify-between border border-gray-100 rounded-xl px-5 py-4 hover:border-blue-200 transition-all group"
              >
                <div>
                  <p className="font-medium text-gray-800 group-hover:text-blue-600">{r.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5 capitalize">{r.resource_type}</p>
                </div>
                <span className="text-xs text-gray-300">View →</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
