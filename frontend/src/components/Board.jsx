import React from "react";
import { useTickets } from "../context/TicketContext.jsx";
import { TicketCard } from "./TicketCard.jsx";
import { Inbox, PlayCircle, CheckCircle, Archive } from "lucide-react";

const COLUMNS = [
  { id: "open", title: "Open", icon: Inbox, color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
  { id: "in_progress", title: "In Progress", icon: PlayCircle, color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
  { id: "resolved", title: "Resolved", icon: CheckCircle, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
  { id: "closed", title: "Closed", icon: Archive, color: "text-slate-400 bg-slate-500/10 border-slate-500/20" }
];

export const Board = () => {
  const { tickets, moveTicketStatus, loading } = useTickets();

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add("bg-slate-900/40");
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove("bg-slate-900/40");
  };

  const handleDrop = (e, columnStatus) => {
    e.preventDefault();
    e.currentTarget.classList.remove("bg-slate-900/40");
    const ticketId = e.dataTransfer.getData("text/plain");
    if (ticketId) {
      moveTicketStatus(ticketId, columnStatus);
    }
  };

  const getTicketsForColumn = (columnId) => {
    return tickets.filter((t) => t.status === columnId);
  };

  if (loading && tickets.length === 0) {
    return (
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {COLUMNS.map((col) => (
          <div key={col.id} class="flex flex-col h-[650px] bg-slate-900/30 border border-slate-800/60 rounded-2xl p-4 animate-pulse">
            <div class="h-6 w-32 bg-slate-800 rounded-md mb-6"></div>
            <div class="space-y-4">
              <div class="h-32 bg-slate-800/80 rounded-xl"></div>
              <div class="h-32 bg-slate-800/80 rounded-xl"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {COLUMNS.map((col) => {
        const columnTickets = getTicketsForColumn(col.id);
        const Icon = col.icon;
        
        return (
          <div
            key={col.id}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, col.id)}
            class="flex flex-col h-[700px] bg-slate-900/20 border border-slate-850/60 rounded-2xl p-4 transition-colors duration-200"
          >
            <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/40">
              <div class="flex items-center gap-2">
                <div class={`p-1.5 rounded-lg border ${col.color}`}>
                  <Icon size={16} />
                </div>
                <h3 class="font-bold text-sm text-slate-200">{col.title}</h3>
              </div>
              <span class="text-xs font-semibold px-2 py-0.5 bg-slate-800/80 text-slate-400 border border-slate-750/80 rounded-full">
                {columnTickets.length}
              </span>
            </div>

            <div class="flex-1 overflow-y-auto space-y-4 pr-1">
              {columnTickets.length > 0 ? (
                columnTickets.map((ticket) => (
                  <TicketCard key={ticket._id || ticket.id} ticket={ticket} />
                ))
              ) : (
                <div class="flex flex-col items-center justify-center h-48 border border-dashed border-slate-800/50 rounded-xl text-slate-500">
                  <span class="text-xs">Drag tickets here</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
