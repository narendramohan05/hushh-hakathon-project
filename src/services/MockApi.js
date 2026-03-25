export const evaluateAppRequest = async (appName, userMode) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let response = {};

      if (userMode === 'Strict') {
        response = {
          email: { allowed: true, statusText: "Shielded Alias Created.", isRed: false },
          location: { allowed: false, statusText: "Blocked. Physical tracking prevented.", isRed: true },
          history: { allowed: false, statusText: "Blocked. Address book secured.", isRed: true },
          aiRationale: "Strict Privacy Enforced: Uber does not need your address book, and I have blocked Location entirely. You will need to manually type your pickup address to preserve absolute location privacy."
        };
      } else if (userMode === 'Open') {
        response = {
          email: { allowed: true, statusText: "Direct Profile Shared.", isRed: false },
          location: { allowed: true, statusText: "Precise GPS Allowed.", isRed: false },
          history: { allowed: true, statusText: "Full Network Shared.", isRed: false },
          aiRationale: "Warning: Open Mode grants unrestricted access. Uber will permanently ingest your entire Contacts list and permanently track your continuous location history."
        };
      } else {
        // Balanced Mode (The Deep Privacy Default)
        response = {
          email: { allowed: true, statusText: "Identity verified for rider safety.", isRed: false },
          location: { allowed: true, statusText: "Location Access Allowed.", isRed: false },
          history: { allowed: false, statusText: "Blocked. Highly Invasive.", isRed: true },
          aiRationale: "Risk Analysis: Uber claims they need your Contacts to 'split fares'. Uploading your address book exposes people who never signed Uber's policy. I blocked it securely."
        };
      }

      resolve(response);
    }, 1200);
  });
};
