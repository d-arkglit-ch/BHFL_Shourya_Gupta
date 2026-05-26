import mongoose from "mongoose";
import { calculateSLA } from "../utils/sla.js";

const ticketSchema = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    customerEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    priority: {
      type: String,
      required: true,
      enum: ["low", "medium", "high", "urgent"]
    },
    status: {
      type: String,
      required: true,
      enum: ["open", "in_progress", "resolved", "closed"],
      default: "open"
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    resolvedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: false
  }
);

ticketSchema.virtual("ageMinutes").get(function () {
  return calculateSLA(this.createdAt, this.resolvedAt, this.priority).ageMinutes;
});

ticketSchema.virtual("slaBreached").get(function () {
  return calculateSLA(this.createdAt, this.resolvedAt, this.priority).slaBreached;
});

ticketSchema.set("toJSON", { virtuals: true });
ticketSchema.set("toObject", { virtuals: true });

export const Ticket = mongoose.model("Ticket", ticketSchema);
export default Ticket;
