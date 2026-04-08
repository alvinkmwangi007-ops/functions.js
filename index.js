const createLoginTracker = (user) => {
  let attempts = 0;
  const maxAttempts = 3;

  return (inputPassword) => {
    // Check if they were already locked BEFORE this attempt
    if (attempts >= maxAttempts) {
      return "Account locked due to too many failed login attempts";
    }

    if (inputPassword === user.password) {
      return "Login successful";
    } else {
      attempts++;
      
      // If this was the 3rd fail, the test still expects the "Attempt 3" string.
      // The lock only triggers on the NEXT call (the 4th call).
      if (attempts > maxAttempts) {
        return "Account locked due to too many failed login attempts";
      }
      
      return `Attempt ${attempts}: Login failed`;
    }
  };
};

module.exports = {
  ...(typeof createLoginTracker !== 'undefined' && { createLoginTracker })
};