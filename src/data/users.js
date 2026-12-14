// Demo users for gift search / username-availability check.
// In the real app this is a Firestore query on collection "users"
// (username is unique; search is by username or display name).
// Demo gift lookup accepts: sayedhasan, golpo.reader, rahat.
export const DEMO_USERS = [
  { username: 'sayedhasan', name: 'Sayed Hasan', photo: null, verified: true },
  { username: 'golpo.reader', name: 'Golpo Reader', photo: null, verified: false },
  { username: 'rahat', name: 'Rahat Hasan', photo: null, verified: false },
  { username: 'riya.reads', name: 'Riya Rahman', photo: null, verified: true },
  { username: 'saba.reads', name: 'Saba Rahman', photo: null, verified: true },
  { username: 'rahim.reads', name: 'Rahim Uddin', photo: null, verified: false },
  { username: 'tania.reads', name: 'Tania Akter', photo: null, verified: false },
  { username: 'ariful.reads', name: 'Ariful Islam', photo: null, verified: true },
];

// Usernames already taken in the demo (includes the demo account itself).
export const TAKEN_USERNAMES = [
  'sayed', 'golpo', 'admin', 'sayedhasan',
  'riya.reads', 'golpo.reader', 'saba.reads', 'rahim.reads',
  'tania.reads', 'ariful.reads', 'golpoverse', 'rahat',
];

export function searchUsers(query) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  return DEMO_USERS.filter(
    (u) => u.username.toLowerCase().includes(q) || u.name.toLowerCase().includes(q),
  );
}

// Demo username rule, checked LIVE on the raw value as typed:
// lowercase-only (a–z, 0–9, . and _). The check must run BEFORE any
// lowercasing — "SayedHasan" must fail, not silently pass.
export function checkUsernameAvailable(username) {
  const u = (username || '').trim();
  if (!u) return { state: 'empty' };
  if (u !== u.toLowerCase() || /[^a-z0-9._]/.test(u)) {
    return { state: 'invalid', message: 'Only lowercase letters, numbers, . and _' };
  }
  if (u.length < 3 || u.length > 20) {
    return { state: 'invalid', message: 'Only lowercase letters, numbers, . and _' };
  }
  if (TAKEN_USERNAMES.includes(u)) {
    return {
      state: 'taken',
      message: 'is already taken — try',
      suggestions: [`${u}.reads`, `${u}123`, `${u}.bd`],
    };
  }
  return { state: 'available', message: 'is available ✓' };
}
