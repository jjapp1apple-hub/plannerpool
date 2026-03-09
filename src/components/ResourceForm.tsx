"use client";

import { useState } from "react";

type Subject = { name: string; slug: string };

type ResourceData = {
  title?: string;
  description?: string;
  subject_slug?: string;
  year_level?: number | null;
  topic?: string;
  resource_type?: string;
  curriculum_codes?: string[];
  file_url_low?: string | null;
  file_url_mid?: string | null;
  file_url_high?: string | null;
  is_published?: boolean;
  id?: string;
};

export default function ResourceForm({
  subjects,
  action,
  defaultValues,
}: {
  subjects: Subject[];
  action: (formData: FormData) => Promise<{ error: string } | void>;
  defaultValues?: ResourceData;
}) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await action(new FormData(e.currentTarget));
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {defaultValues?.id && (
        <input type="hidden" name="id" value={defaultValues.id} />
      )}

      {error && (
        <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg">{error}</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
          <input
            name="title"
            type="text"
            required
            defaultValue={defaultValues?.title}
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
            placeholder="e.g. Fractions Unit Plan — Year 5"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            name="description"
            rows={3}
            defaultValue={defaultValues?.description}
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
            placeholder="Brief overview of this resource..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
          <select
            name="subject_slug"
            required
            defaultValue={defaultValues?.subject_slug}
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="">Select subject</option>
            {subjects.map((s) => (
              <option key={s.slug} value={s.slug}>{s.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Year Level</label>
          <select
            name="year_level"
            defaultValue={defaultValues?.year_level ?? ""}
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="">Select year</option>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((y) => (
              <option key={y} value={y}>Year {y}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Topic</label>
          <input
            name="topic"
            type="text"
            defaultValue={defaultValues?.topic}
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
            placeholder="e.g. Fractions, Persuasive Writing"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Resource Type *</label>
          <select
            name="resource_type"
            required
            defaultValue={defaultValues?.resource_type ?? "lesson"}
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="lesson">Lesson</option>
            <option value="planner">Unit Planner</option>
            <option value="worksheet">Worksheet</option>
            <option value="assessment">Assessment</option>
            <option value="resource_pack">Resource Pack</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Curriculum Codes <span className="text-gray-400 font-normal">(comma separated)</span>
          </label>
          <input
            name="curriculum_codes"
            type="text"
            defaultValue={defaultValues?.curriculum_codes?.join(", ")}
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
            placeholder="e.g. ACMNA106, ACMNA107"
          />
        </div>
      </div>

      <div className="border-t pt-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">
          Differentiated File Links <span className="text-gray-400 font-normal">(paste Google Drive or direct URLs)</span>
        </h3>
        <div className="space-y-3">
          {[
            { label: "Foundation (Low Ability)", name: "file_url_low", value: defaultValues?.file_url_low, color: "green" },
            { label: "Core (Middle Ability)", name: "file_url_mid", value: defaultValues?.file_url_mid, color: "blue" },
            { label: "Extension (High Ability)", name: "file_url_high", value: defaultValues?.file_url_high, color: "purple" },
          ].map(({ label, name, value }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
              <input
                name={name}
                type="url"
                defaultValue={value ?? ""}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="https://..."
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            name="is_published"
            type="checkbox"
            value="true"
            defaultChecked={defaultValues?.is_published}
            className="w-4 h-4 accent-blue-600"
          />
          <span className="text-sm font-medium text-gray-700">Publish immediately</span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-60"
        >
          {loading ? "Saving..." : defaultValues?.id ? "Save Changes" : "Create Resource"}
        </button>
      </div>
    </form>
  );
}
