import { ArrowIcon, ChevronDownIcon } from "./IconSet";

function PaginationButton({ label, children }) {
  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-300 shadow-sm">
      {children || label}
    </div>
  );
}

export default function PaginationBar() {
  return (
    <div className="mt-20 flex flex-col gap-5 px-4 pb-10 text-sm font-semibold text-slate-600 md:flex-row md:items-center md:justify-between">
      <p>6 rows</p>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3">
          <span>Rows per page</span>
          <div className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 shadow-sm">
            <span className="text-slate-400">10</span>
            <ChevronDownIcon />
          </div>
        </div>

        <div className="h-5 w-px bg-slate-200" />
        <p>page 1 of 1</p>

        <div className="flex items-center gap-2">
          <PaginationButton>
            <ArrowIcon direction="left" />
          </PaginationButton>
          <PaginationButton>
            <ArrowIcon direction="left" />
          </PaginationButton>
          <PaginationButton>
            <ArrowIcon direction="right" />
          </PaginationButton>
          <PaginationButton>
            <ArrowIcon direction="right" />
          </PaginationButton>
        </div>
      </div>
    </div>
  );
}
