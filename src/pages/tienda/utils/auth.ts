export interface User {
  name: string;
  email: string;
  password?: string;
  duoc?: boolean;
  preferences?: string[];
  refCode: string;
  points: number;
  referredBy?: string;
  createdAt?: string;
}

type AuthResult =
  | { ok: true; user: User }
  | { ok: false; error: string };

interface Session {
  user: User;
  duoc: boolean;
  loggedAt: string;
}

const USERS_KEY = 'lvlup_users';
const SESSION_KEY = 'lvlup_session';
const REF_POINTS = 200;
const LEVEL_STEP = 500;

const loadUsers = (): User[] => {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); }
  catch { return []; }
};

const saveUsers = (users: User[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const sanitizeUser = (u: User): User => {
  const { password, ...rest } = u;
  return rest as User;
};

const genRefCode = () => 'LV-' + Math.random().toString(36).slice(2, 7).toUpperCase();

const getUniqueRefCode = (users: User[]): string => {
  let code = genRefCode();
  while (users.some(u => (u.refCode || '').toUpperCase() === code)) {
    code = genRefCode();
  }
  return code;
};

const isDuoc = (email: string) => /@duocuc\.cl$/i.test(email);

const ensureDefaults = (u: User, users: User[]): User => {
  if (!u.refCode) u.refCode = getUniqueRefCode(users);
  if (typeof u.points !== 'number') u.points = 0;
  if (!u.preferences) u.preferences = [];
  return u;
};


export const currentUser = (): User | null => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session: Session = JSON.parse(raw);
    return session?.user ?? null;
  } catch { return null; }
};

export const logout = () => {
  localStorage.removeItem(SESSION_KEY);
};

export const login = (email: string, password: string): AuthResult => {
  const users = loadUsers();
  const idx = users.findIndex(u => u.email.trim().toLowerCase() === email.trim().toLowerCase());
  if (idx < 0) return { ok: false, error: 'Usuario no existe.' };

  users[idx] = ensureDefaults(users[idx], users);
  saveUsers(users);

  const user = users[idx];
  if ((user.password || '') !== password) {
    return { ok: false, error: 'Contraseña incorrecta.' };
  }

  const sanitized = sanitizeUser(user);
  const session: Session = {
    user: sanitized,
    duoc: !!user.duoc,
    loggedAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return { ok: true, user: sanitized };
};

export interface CreatePayload {
  name: string;
  email: string;
  password: string;
  birth?: string;
  referredCode?: string;
}

export const createAccount = (payload: CreatePayload): AuthResult => {
  const { name, email, password, referredCode } = payload;

  if (!/.+@.+\..+/.test(email)) return { ok: false, error: 'Correo inválido.' };
  if ((password || '').length < 6) return { ok: false, error: 'La contraseña debe tener al menos 6 caracteres.' };

  const users = loadUsers();
  if (users.some(u => u.email.trim().toLowerCase() === email.trim().toLowerCase())) {
    return { ok: false, error: 'Ya existe una cuenta con ese correo.' };
  }

  const user: User = ensureDefaults({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
    duoc: isDuoc(email),
    preferences: [],
    refCode: getUniqueRefCode(users),
    points: 0,
    createdAt: new Date().toISOString(),
  }, users);

  users.push(user);

  if (referredCode && referredCode.trim()) {
    const code = referredCode.trim().toUpperCase();
    const ref = users.find(u => (u.refCode || '').toUpperCase() === code);
    if (ref) {
      ref.points = (ref.points || 0) + REF_POINTS;
      user.referredBy = ref.refCode;
    }
  }

  saveUsers(users);

  const sanitized = sanitizeUser(user);
  const session: Session = {
    user: sanitized,
    duoc: !!user.duoc,
    loggedAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));

  return { ok: true, user: sanitized };
};

export const addPoints = (email: string, amount: number): User | null => {
  if (!amount || isNaN(amount)) return currentUser();

  const users = loadUsers();
  const idx = users.findIndex(u => u.email.trim().toLowerCase() === email.trim().toLowerCase());
  if (idx < 0) return currentUser();

  users[idx] = ensureDefaults(users[idx], users);
  users[idx].points = (users[idx].points || 0) + Math.max(0, Math.floor(amount));
  saveUsers(users);

  const raw = localStorage.getItem(SESSION_KEY);
  if (raw) {
    const session: Session = JSON.parse(raw);
    if (session?.user?.email?.toLowerCase() === email.trim().toLowerCase()) {
      session.user = sanitizeUser(users[idx]);
      session.duoc = !!users[idx].duoc;
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
  }

  return sanitizeUser(users[idx]);
};

export const spendPoints = (email: string, amount: number): User | null => {
  if (!amount || isNaN(amount) || amount <= 0) return currentUser();

  const users = loadUsers();
  const idx = users.findIndex(u => u.email.trim().toLowerCase() === email.trim().toLowerCase());
  if (idx < 0) return currentUser();

  users[idx] = ensureDefaults(users[idx], users);
  const current = users[idx].points || 0;
  users[idx].points = Math.max(0, current - Math.floor(amount));
  saveUsers(users);

  const raw = localStorage.getItem(SESSION_KEY);
  if (raw) {
    const session: Session = JSON.parse(raw);
    if (session?.user?.email?.toLowerCase() === email.trim().toLowerCase()) {
      session.user = sanitizeUser(users[idx]);
      session.duoc = !!users[idx].duoc;
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
  }

  return sanitizeUser(users[idx]);
};

export const getInviteLink = (user: User): string => {
  const code = (user.refCode || '').toUpperCase();
  return `${window.location.origin}/tienda?ref=${code}`;
};

export const getLevelFromPoints = (points: number) =>
  Math.floor((points || 0) / LEVEL_STEP) + 1;

export const getProgressPctFromPoints = (points: number) =>
  (((points || 0) % LEVEL_STEP) / LEVEL_STEP) * 100;
