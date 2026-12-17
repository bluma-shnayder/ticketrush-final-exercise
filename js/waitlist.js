// רשימת המתנה לכרטיסים שאזלו
function isValidEmail(email) {
  const at = email.indexOf('@');
  return at !== -1 && email.indexOf('.', at) !== -1;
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
