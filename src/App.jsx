import { useState } from "react";
import CreateModal from "./components/CreateModal";
import KnowledgeCard from "./components/KnowledgeCard";
import PaginationBar from "./components/PaginationBar";
import Sidebar from "./components/Sidebar";
import TopBar, { SearchInput } from "./components/TopBar";
import { PlusIcon } from "./components/IconSet";
import { knowledgeCards } from "./data/knowledgeBaseData";

function Toolbar({ onCreateClick }) {
  return (
    <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="text-[34px] font-extrabold tracking-tight text-slate-800">
        Knowledge Base
      </h1>

      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchInput placeholder="Search..." className="w-full sm:w-[225px]" />
        <button
          onClick={onCreateClick}
          className="flex h-11 items-center justify-center gap-2 rounded-xl bg-brandPrimary px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
        >
          <PlusIcon />
          <span>Create New</span>
        </button>
      </div>
    </div>
  );
}

function KnowledgeGrid() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white/70 p-3 shadow-sm">
      <div className="grid gap-3 xl:grid-cols-3">
        {knowledgeCards.map((item) => (
          <KnowledgeCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fafaff]">
      <TopBar />

      <div className="flex flex-col lg:flex-row">
        <Sidebar />

        <main className="flex-1 px-5 py-6 lg:px-6">
          <Toolbar onCreateClick={() => setIsModalOpen(true)} />
          <KnowledgeGrid />
          <PaginationBar />
        </main>
      </div>

      <CreateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
