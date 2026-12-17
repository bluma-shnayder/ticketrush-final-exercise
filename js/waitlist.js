// רשימת המתנה לכרטיסים שאזלו
function isValidEmail(email) {
  const at = email.indexOf('@');
  if (at < 1) return false;
  return email.indexOf('.', at + 2) !== -1 && !email.endsWith('.');
}

// מחזירה מערך חדש – לא משנה את list
function joinWaitlist(list, email) {
  const current = Array.isArray(list) ? list.slice() : [];
  if (typeof email !== 'string') return current;
  const clean = email.trim().toLowerCase();
  if (!isValidEmail(clean)) return current;
  if (current.indexOf(clean) !== -1) return current;
  current.push(clean);
  return current;
}

module.exports = { joinWaitlist };
