export const checkRateLimit = (user: any) => {
  const today = new Date().toISOString().split("T")[0];

  if (user.lastRequestDate !== today) {
    user.requestsToday = 0;
    user.lastRequestDate = today;
  }

  if (user.plan === "FREE" && user.requestsToday >= 5) {
    return false;
  }

  user.requestsToday += 1;
  return true;
};
