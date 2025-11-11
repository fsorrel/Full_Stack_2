import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { currentUser, logout, User } from './utils/auth';
import './AccountPage.css';

const CATEGORIES = [
  'Juegos de Mesa',
  'Accesorios',
  'Consolas',
  'Computadores Gamers',
  'Sillas Gamers',
  'Mouse',
  'Mousepad',
  'Polera Personalizada',
];

const LEVEL_STEP = 500;
const getLevel = (points: number) => Math.floor(points / LEVEL_STEP) + 1;
const getProgressPct = (points: number) =>
  ((points % LEVEL_STEP) / LEVEL_STEP) * 100;

export default function AccountPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(currentUser());

  useEffect(() => {
    if (!user) return;
    let changed = false;
    const users = JSON.parse(localStorage.getItem('lvlup_users') || '[]');

    const idx = users.findIndex((u: any) => u.email === user.email);
    if (idx >= 0) {
      if (!users[idx].refCode) {
        users[idx].refCode =
          'LV-' + Math.random().toString(36).slice(2, 7).toUpperCase();
        changed = true;
      }
      if (typeof users[idx].points !== 'number') {
        users[idx].points = 0;
        changed = true;
      }
    }
    if (changed) {
      localStorage.setItem('lvlup_users', JSON.stringify(users));
      const session = JSON.parse(localStorage.getItem('lvlup_session') || 'null');
      if (session?.user?.email === user.email) {
        const merged = {
          ...session,
          user: {
            ...session.user,
            refCode: users[idx].refCode,
            points: users[idx].points,
          },
        };
        localStorage.setItem('lvlup_session', JSON.stringify(merged));
        setUser(merged.user);
      }
    }
  }, [user]);

  if (!user) {
    navigate('/tienda');
    return null;
  }

  const [name, setName] = useState(user.name);
  const [pass, setPass] = useState('');
  const [pass2, setPass2] = useState('');
  const [prefs, setPrefs] = useState<string[]>(user.preferences ?? []);

  const canSave =
    name.trim().length >= 3 && (pass === '' || pass.length >= 6) && pass === pass2;

  const togglePref = (cat: string) => {
    setPrefs((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleSave = () => {
    const users = JSON.parse(localStorage.getItem('lvlup_users') || '[]');
    const idx = users.findIndex((x: any) => x.email === user.email);
    const updatedUser = {
      ...(idx >= 0 ? users[idx] : user),
      name: name.trim(),
      preferences: prefs,
      ...(pass ? { password: pass } : {}),
    };
    if (idx >= 0) users[idx] = updatedUser;
    else users.push(updatedUser);
    localStorage.setItem('lvlup_users', JSON.stringify(users));

    const session = JSON.parse(localStorage.getItem('lvlup_session') || 'null');
    if (session?.user?.email === user.email) {
      const merged = {
        ...session,
        user: {
          ...session.user,
          name: updatedUser.name,
          preferences: updatedUser.preferences,
        },
      };
      localStorage.setItem('lvlup_session', JSON.stringify(merged));
      setUser(merged.user);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/tienda');
  };

  const points = user.points ?? 0;
  const level = useMemo(() => getLevel(points), [points]);
  const pct = useMemo(() => getProgressPct(points), [points]);
  const shareUrl = `${window.location.origin}/tienda?ref=${user.refCode}`;

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      alert('¡Copiado al portapapeles!');
    } catch {
      prompt('Copia manualmente:', text);
    }
  };

  return (
    <div className="account-page">
      <div className="account-page-bar">
        <button className="pill-button ghost" onClick={() => navigate(-1)}>
          ← Volver
        </button>
        <h2 className="account-title">Mi cuenta</h2>
        <span />
      </div>


      <div className="account-form">
        <section className="lvlup-card">
          <div className="lvlup-row">
            <div className="lvlup-pill">Nivel {level}</div>
            <div className="lvlup-points">{points.toLocaleString()} pts</div>
          </div>
          <div className="lvlup-progress">
            <div className="lvlup-progress-bar" style={{ width: `${pct}%` }} />
          </div>
          <p className="lvlup-small">
            {Math.floor(points % LEVEL_STEP)}/{LEVEL_STEP} pts para nivel {level + 1}
          </p>

          <div className="ref-card">
            <div className="ref-line">
              <span className="ref-label">Tu código:</span>
              <code className="ref-code">{user.refCode}</code>
              <button
                className="pill-button ghost"
                onClick={() => copy(user.refCode)}
              >
                Copiar código
              </button>
            </div>
            <div className="ref-line">
              <span className="ref-label">Link de invitación:</span>
              <code className="ref-code">{shareUrl}</code>
              <button className="pill-button ghost" onClick={() => copy(shareUrl)}>
                Copiar link
              </button>
            </div>
            <p className="ref-help">
              Cada registro con tu código suma <b>+200 pts</b> a tu cuenta. 🎉
            </p>
          </div>
        </section>

        <label>
          Nombre completo
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
          />
        </label>

        <label>
          Correo (no editable)
          <input type="email" value={user.email} disabled />
        </label>

        <label>
          Nuevo password (opcional)
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="****** (mín. 6 si lo cambias)"
          />
        </label>

        <label>
          Repetir password
          <input
            type="password"
            value={pass2}
            onChange={(e) => setPass2(e.target.value)}
            placeholder="Repite el password"
          />
        </label>

        <h3 className="account-title" style={{ textAlign: 'left', marginTop: '1.5rem' }}>
          Preferencias de compra
        </h3>
        <span className="helper">Elige tus categorías favoritas para personalizar la tienda.</span>

        <div className="prefs-wrap">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`pref-chip ${prefs.includes(c) ? 'active' : ''}`}
              onClick={() => togglePref(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="account-actions">
          <button className="pill-button primary" onClick={handleSave} disabled={!canSave}>
            Guardar
          </button>
          <button className="pill-button ghost" onClick={() => navigate(-1)}>
            Cerrar
          </button>
          <button className="pill-button danger" onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );
}
