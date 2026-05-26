import Ticket from "../models/ticket.model.js";
import { validateTicketInput, isValidTransition } from "../validators/ticket.validator.js";

export const createTicket = async (req, res, next) => {
  try {
    const { errors, isValid } = validateTicketInput(req.body);
    if (!isValid) {
      return res.status(400).json({ success: false, errors });
    }
    
    const { subject, description, customerEmail, priority } = req.body;
    const ticket = await Ticket.create({
      subject,
      description,
      customerEmail,
      priority,
      status: "open"
    });
    
    res.status(201).json({ success: true, data: ticket });
  } catch (error) {
    next(error);
  }
};

export const getTickets = async (req, res, next) => {
  try {
    const { status, priority, breached } = req.query;
    const query = {};
    
    if (status) {
      query.status = status;
    }
    
    if (priority) {
      query.priority = priority;
    }
    
    let tickets = await Ticket.find(query).sort({ createdAt: -1 });
    
    if (breached !== undefined) {
      const isBreachedFilter = breached === "true";
      tickets = tickets.filter(ticket => ticket.slaBreached === isBreachedFilter);
    }
    
    res.status(200).json({ success: true, count: tickets.length, data: tickets });
  } catch (error) {
    next(error);
  }
};

export const updateTicketStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!status || !["open", "in_progress", "resolved", "closed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "A valid status (open, in_progress, resolved, closed) is required"
      });
    }
    
    const ticket = await Ticket.findById(id);
    if (!ticket) {
      return res.status(404).json({ success: false, message: "Ticket not found" });
    }
    
    if (ticket.status === status) {
      return res.status(200).json({ success: true, data: ticket });
    }
    
    if (!isValidTransition(ticket.status, status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status transition from '${ticket.status}' to '${status}'`
      });
    }
    
    const oldStatus = ticket.status;
    ticket.status = status;
    
    if (status === "resolved") {
      ticket.resolvedAt = new Date();
    } else if (oldStatus === "resolved") {
      ticket.resolvedAt = null;
    }
    
    await ticket.save();
    
    res.status(200).json({ success: true, data: ticket });
  } catch (error) {
    next(error);
  }
};

export const deleteTicket = async (req, res, next) => {
  try {
    const { id } = req.params;
    const ticket = await Ticket.findByIdAndDelete(id);
    
    if (!ticket) {
      return res.status(404).json({ success: false, message: "Ticket not found" });
    }
    
    res.status(200).json({ success: true, message: "Ticket deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export const getTicketStats = async (req, res, next) => {
  try {
    const tickets = await Ticket.find({});
    
    const statusCounts = {
      open: 0,
      in_progress: 0,
      resolved: 0,
      closed: 0
    };
    
    const priorityCounts = {
      low: 0,
      medium: 0,
      high: 0,
      urgent: 0
    };
    
    let totalBreached = 0;
    let breachedOpenCount = 0;
    
    tickets.forEach(ticket => {
      if (statusCounts[ticket.status] !== undefined) {
        statusCounts[ticket.status]++;
      }
      
      if (priorityCounts[ticket.priority] !== undefined) {
        priorityCounts[ticket.priority]++;
      }
      
      if (ticket.slaBreached) {
        totalBreached++;
        if (ticket.status === "open" || ticket.status === "in_progress") {
          breachedOpenCount++;
        }
      }
    });
    
    res.status(200).json({
      success: true,
      stats: {
        statusCounts,
        priorityCounts,
        totalTickets: tickets.length,
        totalBreached,
        breachedOpenCount
      }
    });
  } catch (error) {
    next(error);
  }
};
