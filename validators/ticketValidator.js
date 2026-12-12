//Validates attendee registration and ticket limits.

function validateRegistration(attendee) {
  if (!attendee  || !attendee.email)  {
    return { valid: false, error: "Attendee email is required." };
  }

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(attendee.email.trim() )) {
    return { valid: false, error: "Please enter a valid email address." };
  }

const validTiers = ["General", "VIP", "Student"];
  if (!validTiers.includes(attendee.tier)) {
    return {valid: false, error: Invalid ticket tier selected." };
}

if (attendee.quantity < 1 || attendee.quantity > 5) {
  return {valid: false, error: "Ticket quantity must be between 1 and 5."};
}

return {valid: true, error: null};
}

module.exports = {validateRegistration };
