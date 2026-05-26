const STATUS_ORDER = ["open", "in_progress", "resolved", "closed"];

export const isValidTransition = (currentStatus, newStatus) => {
  const currentIndex = STATUS_ORDER.indexOf(currentStatus);
  const newIndex = STATUS_ORDER.indexOf(newStatus);
  
  if (currentIndex === -1 || newIndex === -1) {
    return false;
  }
  
  if (newIndex === currentIndex + 1) {
    return true;
  }
  
  if (newIndex === currentIndex - 1) {
    return true;
  }
  
  return false;
};

export const validateTicketInput = (data) => {
  const errors = {};
  
  if (!data.subject || typeof data.subject !== "string" || !data.subject.trim()) {
    errors.subject = "Subject is required";
  }
  
  if (!data.description || typeof data.description !== "string" || !data.description.trim()) {
    errors.description = "Description is required";
  }
  
  if (!data.customerEmail || typeof data.customerEmail !== "string" || !data.customerEmail.trim()) {
    errors.customerEmail = "Customer email is required";
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.customerEmail)) {
      errors.customerEmail = "Please provide a valid email address";
    }
  }
  
  if (!data.priority || !["low", "medium", "high", "urgent"].includes(data.priority)) {
    errors.priority = "Priority must be one of: low, medium, high, urgent";
  }
  
  return {
    errors,
    isValid: Object.keys(errors).length === 0
  };
};
