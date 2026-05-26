import React from "react";
import { useTickets } from "../context/TicketContext.jsx";
import { AlertCircle, Clock, Trash2, ArrowRight, ArrowLeft, Mail } from "lucide-react";

export const TicketCard = ({ ticket }) => {
  const { moveTicketStatus, removeTicket } = useTickets();
  const { _id, subject, description, customerEmail, priority, status, ageMinutes, slaBreached } = ticket;

  const priorityStyles = {
    low: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    medium: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    high: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    urgent: "bg-red-500/10 text-red-400 border-red-500/20 animate-pulse"
  };

  const formatAge = (mins) => {
    if (mins < 60) return `${mins}m`;
    const hours = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    if (hours < 24) return `${hours}h ${remainingMins}m`;
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    return `${days}d ${remainingHours}h`;
  };

  const handleDragStart = (e) => {
    e.dataTransfer.setData("text/plain", _id);
    e.currentTarget.classList.add("opacity-40");
  };

  const handleDragEnd = (e) => {
    e.currentTarget.classList.remove("opacity-40");
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      class={`group relative bg-slate-900/80 border ${
        slaBreached
          ? "border-red-500/30 hover:border-red-500/50 shadow-md shadow-red-950/5"
          : "border-slate-800/80 hover:border-slate-700/80"
      } rounded-xl p-4.5 transition-all duration-200 cursor-grab active:cursor-grabbing hover:shadow-lg hover:shadow-slate-950/40`}
    >
      <div class="flex items-start justify-between gap-3 mb-2.5">
        <h4 class="font-semibold text-sm leading-snug text-slate-100 group-hover:text-white transition-colors duration-150 break-words flex-1">
          {subject}
        </h4>
        <span class={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${priorityStyles[priority]}`}>
          {priority}
        </span>
      </div>

      <p class="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4 break-words">
        {description}
      </p>

      <div class="flex items-center gap-1.5 text-xs text-slate-400 mb-4 bg-slate-950/40 px-2 py-1.5 rounded-lg border border-slate-900/60 break-all">
        <Mail size={12} class="shrink-0 text-slate-500" />
        <span class="truncate">{customerEmail}</span>
      </div>

      <div class="flex items-center justify-between pt-3.5 border-t border-slate-800/60 text-xs">
        <div class="flex items-center gap-3">
          <div class="flex items-center gap-1 text-slate-400">
            <Clock size={13} class="text-slate-500" />
            <span>{formatAge(ageMinutes)}</span>
          </div>

          {slaBreached && (
            <div class="flex items-center gap-1 text-red-400 font-medium">
              <AlertCircle size={13} class="animate-bounce" />
              <span>Breached</span>
            </div>
          )}
        </div>

        <div class="flex items-center gap-1">
          <button
            onClick={() => removeTicket(_id)}
            class="p-1.5 rounded-md hover:bg-red-500/10 text-slate-500 hover:text-red-400 border border-transparent hover:border-red-500/20 transition-all duration-150 mr-1"
            title="Delete Ticket"
          >
            <Trash2 size={13.5} />
          </button>

          {status === "in_progress" && (
            <button
              onClick={() => moveTicketStatus(_id, "open")}
              class="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60 transition-all duration-150"
              title="Return to Open"
            >
              <ArrowLeft size={13.5} />
            </button>
          )}

          {status === "resolved" && (
            <button
              onClick={() => moveTicketStatus(_id, "in_progress")}
              class="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60 transition-all duration-150"
              title="Return to In Progress"
            >
              <ArrowLeft size={13.5} />
            </button>
          )}

          {status === "closed" && (
            <button
              onClick={() => moveTicketStatus(_id, "resolved")}
              class="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/60 transition-all duration-150"
              title="Reopen as Resolved"
            >
              <ArrowLeft size={13.5} />
            </button>
          )}

          {status === "open" && (
            <button
              onClick={() => moveTicketStatus(_id, "in_progress")}
              class="p-1.5 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-900/20 transition-all duration-150 flex items-center gap-1 px-2.5 font-medium"
              title="Start Progress"
            >
              <span>Work</span>
              <ArrowRight size={13.5} />
            </button>
          )}

          {status === "in_progress" && (
            <button
              onClick={() => moveTicketStatus(_id, "resolved")}
              class="p-1.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm shadow-emerald-900/20 transition-all duration-150 flex items-center gap-1 px-2.5 font-medium"
              title="Resolve Ticket"
            >
              <span>Resolve</span>
              <ArrowRight size={13.5} />
            </button>
          )}

          {status === "resolved" && (
            <button
              onClick={() => moveTicketStatus(_id, "closed")}
              class="p-1.5 rounded-md bg-slate-700 hover:bg-slate-600 text-white transition-all duration-150 flex items-center gap-1 px-2.5 font-medium"
              title="Close Ticket"
            >
              <span>Close</span>
              <ArrowRight size={13.5} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
