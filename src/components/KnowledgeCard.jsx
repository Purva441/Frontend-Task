import { MoreIcon } from "./IconSet";

export default function KnowledgeCard({ item }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold text-slate-700">
          {item.title}
        </h3>
        <span className="text-slate-400">
          <MoreIcon />
        </span>
      </div>

      <p className="min-h-[92px] max-w-[320px] text-sm leading-7 text-slate-500">
        {item.description}
      </p>

      <div className="mt-6 border-t border-slate-100 pt-4 text-sm font-semibold text-slate-400">
        <span>Created On: </span>
        <span>{item.createdOn}</span>
      </div>
    </article>
  );
}
