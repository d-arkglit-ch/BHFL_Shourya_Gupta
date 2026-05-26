import React, { useState } from "react";
import { useTickets } from "../context/TicketContext.jsx";
import { X, AlertCircle } from "lucide-react";

export const TicketForm = ({ isOpen, onClose }) => {
  const { createNewTicket } = useTickets();
  const [formData, setFormData] = useState({
    subject: "",
    description: "",
    customerEmail: "",
    priority: "medium"
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }
    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }
    if (!formData.customerEmail.trim()) {
      newErrors.customerEmail = "Customer email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.customerEmail)) {
        newErrors.customerEmail = "Please provide a valid email address";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setSubmitting(true);
    const result = await createNewTicket(formData);
    setSubmitting(false);
    
    if (result && result.success) {
      setFormData({
        subject: "",
        description: "",
        customerEmail: "",
        priority: "medium"
      });
      onClose();
    } else if (result && result.errors) {
      setErrors(result.errors);
    }
  };

  return (
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div class="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div class="flex items-center justify-between px-6 py-4 border-b border-slate-800/80">
          <h3 class="font-bold text-lg text-slate-100">Submit Support Ticket</h3>
          <button
            onClick={onClose}
            class="text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-800 transition-all"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} class="p-6 space-y-4">
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Subject
            </label>
            <input
              type="text"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              class={`w-full bg-slate-950 border ${
                errors.subject ? "border-red-500/50 focus:border-red-500" : "border-slate-800 focus:border-indigo-500"
              } rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none transition-colors`}
              placeholder="What seems to be the problem?"
            />
            {errors.subject && (
              <p class="mt-1 text-xs text-red-400 flex items-center gap-1">
                <AlertCircle size={12} /> {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Customer Email
            </label>
            <input
              type="text"
              value={formData.customerEmail}
              onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
              class={`w-full bg-slate-950 border ${
                errors.customerEmail ? "border-red-500/50 focus:border-red-500" : "border-slate-800 focus:border-indigo-500"
              } rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none transition-colors`}
              placeholder="customer@company.com"
            />
            {errors.customerEmail && (
              <p class="mt-1 text-xs text-red-400 flex items-center gap-1">
                <AlertCircle size={12} /> {errors.customerEmail}
              </p>
            )}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Priority
              </label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
              >
                <option value="low">Low (72h SLA)</option>
                <option value="medium">Medium (24h SLA)</option>
                <option value="high">High (4h SLA)</option>
                <option value="urgent">Urgent (1h SLA)</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              class={`w-full bg-slate-950 border ${
                errors.description ? "border-red-500/50 focus:border-red-500" : "border-slate-800 focus:border-indigo-500"
              } rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none transition-colors resize-none`}
              placeholder="Describe the issue in detail..."
            />
            {errors.description && (
              <p class="mt-1 text-xs text-red-400 flex items-center gap-1">
                <AlertCircle size={12} /> {errors.description}
              </p>
            )}
          </div>

          <div class="flex items-center justify-end gap-3 pt-4 border-t border-slate-800/80">
            <button
              type="button"
              onClick={onClose}
              class="px-5 py-2.5 rounded-xl border border-slate-800 text-sm font-semibold text-slate-300 hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-sm font-semibold text-white shadow-lg shadow-indigo-900/25 transition-all"
            >
              {submitting ? "Submitting..." : "Submit Ticket"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
