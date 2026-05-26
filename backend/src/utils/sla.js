export const SLA_TARGETS = {
  urgent: 60,
  high: 240,
  medium: 1440,
  low: 4320
};

export const getSLADuration = (priority) => {
  return SLA_TARGETS[priority] || SLA_TARGETS.low;
};

export const calculateSLA = (createdAt, resolvedAt, priority) => {
  const createdDate = new Date(createdAt);
  const endDate = resolvedAt ? new Date(resolvedAt) : new Date();
  
  const ageMs = endDate - createdDate;
  const ageMinutes = Math.max(0, Math.floor(ageMs / 1000 / 60));
  
  const slaTargetMinutes = getSLADuration(priority);
  
  let slaBreached = false;
  if (resolvedAt) {
    const resolutionMs = new Date(resolvedAt) - createdDate;
    const resolutionMinutes = Math.floor(resolutionMs / 1000 / 60);
    slaBreached = resolutionMinutes > slaTargetMinutes;
  } else {
    slaBreached = ageMinutes > slaTargetMinutes;
  }
  
  return {
    ageMinutes,
    slaBreached
  };
};
