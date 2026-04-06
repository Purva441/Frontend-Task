export default function CreateModal({ isOpen, onClose }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-end bg-slate-900/45">
      <div className="hidden flex-1 sm:block" onClick={onClose} />
      <div className="flex h-full w-full max-w-[420px] flex-col bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 pb-4 pt-6">
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Create New Knowledge Base
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Best for quick answers from documents, websites and text files.
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100"
            aria-label="Close"
          >
            <span className="text-base leading-none">×</span>
          </button>
        </div>

        <div className="flex-1 space-y-5 px-6 py-5">
          <div>
            <label className="text-xs font-semibold text-slate-500">
              Name <span className="text-red-400">*</span>
            </label>
            <p className="mt-1 text-[11px] text-slate-400">
              (Cannot be edited later)
            </p>
            <input
              type="text"
              placeholder="Name"
              className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-600 outline-none focus:border-brandPrimary"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500">
              Description
            </label>
            <textarea
              placeholder="Description"
              className="mt-2 min-h-[86px] w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 outline-none focus:border-brandPrimary"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500">
              Vector Store <span className="text-red-400">*</span>
            </label>
            <select className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-600 outline-none focus:border-brandPrimary">
              <option>Qdrant</option>
              <option>Pinecone</option>
              <option>Weaviate</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500">
              LLM Embedding Model <span className="text-red-400">*</span>
            </label>
            <select className="mt-2 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-600 outline-none focus:border-brandPrimary">
              <option>text-embedding-ada-002</option>
              <option>text-embedding-3-small</option>
              <option>text-embedding-3-large</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-end border-t border-slate-200 px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-lg bg-brandPrimary px-6 py-2 text-sm font-semibold text-white"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}
