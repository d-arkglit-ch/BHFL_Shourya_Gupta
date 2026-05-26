import React, { useState, useEffect } from "react";
import { TicketProvider, useTickets } from "./context/TicketContext.jsx";
import { StatsBar } from "./components/StatsBar.jsx";
import { Board } from "./components/Board.jsx";
import { TicketForm } from "./components/TicketForm.jsx";
import { Toaster } from "react-hot-toast";
import { Plus, SlidersHorizontal, AlertTriangle, Layers } from "lucide-react";

const MainDashboard = () => {
  const { filters, updateFilters, fetchTickets, fetchStats } = useTickets();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchTickets();
    fetchStats();
  }, [fetchTickets, fetchStats]);

  return (
    <div class="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div class="flex items-center gap-3">
          <div class="p-3 bg-gradient-to-tr from-indigo-600 to-indigo-500 rounded-2xl shadow-lg shadow-indigo-900/30">
            <Layers class="text-white" size={24} />
          </div>
          <div>
            <h1 class="text-2xl font-bold tracking-tight text-white">DeskFlow</h1>
            <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Support Ticket Board</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button
            onClick={() => setIsModalOpen(true)}
            class="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-semibold shadow-lg shadow-indigo-900/25 transition-all duration-150"
          >
            <Plus size={16} />
            <span>Create Ticket</span>
          </button>
        </div>
      </header>

      <StatsBar />

      <section class="bg-slate-900/30 border border-slate-850/80 rounded-2xl p-5 mb-8 backdrop-blur-md">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div class="flex items-center gap-2.5 text-slate-400 text-sm font-medium">
            <SlidersHorizontal size={16} class="text-slate-500" />
            <span>Filters</span>
          </div>

          <div class="flex flex-wrap items-center gap-4">
            <div class="flex items-center gap-2">
              <span class="text-xs text-slate-400 font-semibold uppercase tracking-wider">Priority:</span>
              <select
                value={filters.priority}
                onChange={(e) => updateFilters({ priority: e.target.value })}
                class="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors"
              >
                <option value="">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div class="flex items-center gap-2">
              <span class="text-xs text-slate-400 font-semibold uppercase tracking-wider">SLA Status:</span>
              <select
                value={filters.breached}
                onChange={(e) => updateFilters({ breached: e.target.value })}
                class="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors"
              >
                <option value="">All Statuses</option>
                <option value="true">Breached</option>
                <option value="false">Within SLA</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <Board />

      <TicketForm isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export const App = () => {
  return (
    <TicketProvider>
      <MainDashboard />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#0f172a",
            color: "#f8fafc",
            border: "1px solid #1e293b",
            borderRadius: "12px",
            fontSize: "13px"
          }
        }}
      />
    </TicketProvider>
  );
};

export default App;
