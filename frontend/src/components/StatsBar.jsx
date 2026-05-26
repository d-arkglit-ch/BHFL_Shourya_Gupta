import React from "react";
import { useTickets } from "../context/TicketContext.jsx";
import { Inbox, PlayCircle, CheckCircle, Archive, AlertTriangle, BarChart3 } from "lucide-react";

export const StatsBar = () => {
  const { stats } = useTickets();
  const { statusCounts, totalTickets, totalBreached, breachedOpenCount } = stats;

  const cardClasses = "relative bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 overflow-hidden backdrop-blur-md transition-all duration-300 hover:border-slate-700/80 hover:shadow-lg hover:shadow-slate-950/20";
  const glowClasses = "absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-3xl opacity-10";

  return (
    <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
      <div class={cardClasses}>
        <div class={`${glowClasses} bg-indigo-500`}></div>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">Total</p>
            <h3 class="text-2xl font-bold mt-1 text-slate-100">{totalTickets}</h3>
          </div>
          <div class="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <BarChart3 size={20} />
          </div>
        </div>
      </div>

      <div class={cardClasses}>
        <div class={`${glowClasses} bg-blue-500`}></div>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">Open</p>
            <h3 class="text-2xl font-bold mt-1 text-slate-100">{statusCounts.open}</h3>
          </div>
          <div class="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Inbox size={20} />
          </div>
        </div>
      </div>

      <div class={cardClasses}>
        <div class={`${glowClasses} bg-amber-500`}></div>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">In Progress</p>
            <h3 class="text-2xl font-bold mt-1 text-slate-100">{statusCounts.in_progress}</h3>
          </div>
          <div class="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <PlayCircle size={20} />
          </div>
        </div>
      </div>

      <div class={cardClasses}>
        <div class={`${glowClasses} bg-emerald-500`}></div>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">Resolved</p>
            <h3 class="text-2xl font-bold mt-1 text-slate-100">{statusCounts.resolved}</h3>
          </div>
          <div class="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle size={20} />
          </div>
        </div>
      </div>

      <div class={cardClasses}>
        <div class={`${glowClasses} bg-slate-500`}></div>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">Closed</p>
            <h3 class="text-2xl font-bold mt-1 text-slate-100">{statusCounts.closed}</h3>
          </div>
          <div class="p-2.5 rounded-xl bg-slate-500/10 text-slate-400 border border-slate-500/20">
            <Archive size={20} />
          </div>
        </div>
      </div>

      <div class={`${cardClasses} border-red-500/20 hover:border-red-500/40 bg-red-950/10`}>
        <div class="absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-3xl bg-red-500 opacity-20"></div>
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-red-400">SLA Breached</p>
            <h3 class="text-2xl font-bold mt-1 text-red-400 flex items-baseline gap-1.5">
              {totalBreached}
              {breachedOpenCount > 0 && (
                <span class="text-xs font-medium text-red-500">
                  ({breachedOpenCount} open)
                </span>
              )}
            </h3>
          </div>
          <div class="p-2.5 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20">
            <AlertTriangle size={20} />
          </div>
        </div>
      </div>
    </div>
  );
};
