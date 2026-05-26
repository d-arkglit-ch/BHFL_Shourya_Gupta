import React, { createContext, useContext, useState, useCallback } from "react";
import API from "../api/client.js";
import toast from "react-hot-toast";

const TicketContext = createContext(null);

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({
    statusCounts: { open: 0, in_progress: 0, resolved: 0, closed: 0 },
    priorityCounts: { low: 0, medium: 0, high: 0, urgent: 0 },
    totalTickets: 0,
    totalBreached: 0,
    breachedOpenCount: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [filters, setFilters] = useState({
    priority: "",
    breached: ""
  });

  const fetchStats = useCallback(async () => {
    try {
      const response = await API.get("/tickets/stats");
      if (response.data.success) {
        setStats(response.data.stats);
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchTickets = useCallback(async (activeFilters = filters) => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (activeFilters.priority) {
        params.priority = activeFilters.priority;
      }
      if (activeFilters.breached) {
        params.breached = activeFilters.breached;
      }
      
      const response = await API.get("/tickets", { params });
      if (response.data.success) {
        setTickets(response.data.data);
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to load tickets";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const updateFilters = useCallback((newFilters) => {
    const updated = { ...filters, ...newFilters };
    setFilters(updated);
    fetchTickets(updated);
  }, [filters, fetchTickets]);

  const createNewTicket = async (ticketData) => {
    try {
      const response = await API.post("/tickets", ticketData);
      if (response.data.success) {
        toast.success("Ticket submitted successfully!");
        fetchTickets();
        fetchStats();
        return { success: true };
      }
    } catch (err) {
      const serverErrors = err.response?.data?.errors;
      if (serverErrors) {
        return { success: false, errors: serverErrors };
      }
      const msg = err.response?.data?.message || "Failed to submit ticket";
      toast.error(msg);
      return { success: false, error: msg };
    }
  };

  const moveTicketStatus = async (ticketId, newStatus) => {
    const originalTickets = [...tickets];
    const originalStats = { ...stats };
    
    const ticketToMove = tickets.find(t => t.id === ticketId || t._id === ticketId);
    if (!ticketToMove) return;
    
    const oldStatus = ticketToMove.status;
    
    setTickets(prev =>
      prev.map(t => {
        if (t.id === ticketId || t._id === ticketId) {
          const updated = { ...t, status: newStatus };
          if (newStatus === "resolved") {
            updated.resolvedAt = new Date().toISOString();
          } else if (oldStatus === "resolved") {
            updated.resolvedAt = null;
          }
          return updated;
        }
        return t;
      })
    );
    
    try {
      const response = await API.patch(`/tickets/${ticketId}`, { status: newStatus });
      if (response.data.success) {
        fetchStats();
      }
    } catch (err) {
      setTickets(originalTickets);
      setStats(originalStats);
      const msg = err.response?.data?.message || "Unauthorized status transition";
      toast.error(msg);
    }
  };

  const removeTicket = async (ticketId) => {
    try {
      const response = await API.delete(`/tickets/${ticketId}`);
      if (response.data.success) {
        toast.success("Ticket deleted successfully!");
        fetchTickets();
        fetchStats();
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to delete ticket";
      toast.error(msg);
    }
  };

  return (
    <TicketContext.Provider
      value={{
        tickets,
        stats,
        loading,
        error,
        filters,
        updateFilters,
        fetchTickets,
        fetchStats,
        createNewTicket,
        moveTicketStatus,
        removeTicket
      }}
    >
      {children}
    </TicketContext.Provider>
  );
};

export const useTickets = () => {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error("useTickets must be used within a TicketProvider");
  }
  return context;
};
