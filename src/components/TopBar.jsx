import { AppLogo, BellIcon, ChevronDownIcon, SearchIcon } from "./IconSet";

function SearchInput({
  placeholder,
  dark = false,
  className = "",
  shortcutText = "",
}) {
  const styles = dark
    ? "border border-white/10 bg-white/10 text-white placeholder:text-white/40"
    : "border border-slate-200 bg-white text-slate-700 placeholder:text-slate-400 shadow-sm";

  return (
    <div
      className={`flex h-11 items-center gap-3 rounded-xl px-4 ${styles} ${className}`}
    >
      <span className={dark ? "text-white/60" : "text-slate-400"}>
        <SearchIcon />
      </span>
      <input
        type="text"
        placeholder={placeholder}
        className={`w-full bg-transparent text-sm outline-none ${
          dark ? "text-white" : "text-slate-700"
        }`}
      />
      {shortcutText ? (
        <span className="text-xs font-semibold text-white/40">{shortcutText}</span>
      ) : null}
    </div>
  );
}

export default function TopBar() {
  return (
    <header className="px-5 pt-5">
      <div className="flex min-h-[74px] items-center justify-between rounded-2xl bg-brandSecondary px-4 py-3 shadow-panel">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <AppLogo />
            <span className="text-2xl font-extrabold tracking-tight text-white">
              Worcspace
            </span>
          </div>
          <div className="flex h-9 items-center gap-2 rounded-full bg-brandPrimary/25 px-4 text-sm font-semibold text-white">
            <span>Worcspace 1</span>
            <ChevronDownIcon />
          </div>
        </div>

        <div className="hidden w-full max-w-md px-6 lg:block">
          <SearchInput placeholder="Search..." dark shortcutText="⌘K" />
        </div>

        <div className="flex items-center gap-4">
          <div className="text-white/80">
            <BellIcon />
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-sm font-bold text-white">
            GK
          </div>
        </div>
      </div>
    </header>
  );
}

export { SearchInput };
