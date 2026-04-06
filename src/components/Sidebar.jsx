import { sidebarSections } from "../data/knowledgeBaseData";
import { SidebarIcon } from "./IconSet";

function SidebarItem({ item }) {
  const activeStyles = item.active
    ? "bg-indigo-50 text-brandPrimary"
    : "text-slate-600 hover:bg-slate-50";

  return (
    <li>
      <div
        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[15px] font-medium transition ${activeStyles}`}
      >
        <SidebarIcon type={item.icon} />
        <span>{item.name}</span>
      </div>
    </li>
  );
}

export default function Sidebar() {
  return (
    <aside className="w-full max-w-[250px] border-r border-slate-200/80 bg-white px-5 py-6">
      {sidebarSections.map((section) => (
        <div key={section.title} className="mb-7">
          <p className="mb-4 text-xs font-extrabold tracking-wide text-slate-400">
            {section.title}
          </p>
          <ul className="space-y-1.5">
            {section.items.map((item) => (
              <SidebarItem key={item.name} item={item} />
            ))}
          </ul>
        </div>
      ))}
    </aside>
  );
}
