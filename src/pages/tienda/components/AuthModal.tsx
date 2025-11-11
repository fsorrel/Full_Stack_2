import React, { useMemo, useState } from 'react';
import { createAccount, login, User } from '../utils/auth';

type Step = 'signin' | 'age' | 'signup';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onAuth: (user: User) => void;
}

const AuthModal: React.FC<Props> = ({ isOpen, onClose, onAuth }) => {
  const [step, setStep] = useState<Step>('signin');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [pass2, setPass2] = useState('');
  const [birth, setBirth] = useState('');
  const [accept, setAccept] = useState(false);
  const [error, setError] = useState<string>('');

  const isDuoc = useMemo(() => /@duocuc\.cl$/i.test(email), [email]);
  const canSignup =
    name.trim().length >= 3 &&
    /.+@.+\..+/.test(email) &&
    pass.length >= 6 &&
    pass === pass2 &&
    birth !== '' &&
    accept;

  if (!isOpen) return null;

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        {step === 'signin' && (
          <>
            <h3 className="auth-title">Iniciar sesión</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const res = login(loginEmail, loginPass);
                if (res.ok) {
                  onAuth(res.user);
                  onClose();
                } else {
                  setError(res.error);
                }
              }}
              className="auth-form"
            >
              <label>
                Correo
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                />
              </label>
              <label>
                Contraseña
                <input
                  type="password"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="******"
                  required
                  minLength={6}
                />
              </label>

              <div className="auth-actions">
                <button className="btn" type="submit">Entrar</button>
                <button className="btn btn-ghost" type="button" onClick={onClose}>Cancelar</button>
              </div>
              {error && <p className="auth-error">{error}</p>}
              <p className="auth-switch">
                ¿No tienes cuenta?{' '}
                <button type="button" className="link-like" onClick={() => setStep('age')}>
                  ¡Creémosla!
                </button>
              </p>
            </form>
          </>
        )}

        {step === 'age' && (
          <>
            <h3 className="auth-title">Verificación de edad</h3>
            <p className="auth-text">¿Tienes 18 años o más?</p>
            <div className="auth-actions">
              <button className="btn" onClick={() => setStep('signup')}>Sí, tengo 18+</button>
              <button className="btn btn-ghost" onClick={onClose}>Cancelar</button>
              <button className="btn btn-ghost" onClick={() => setStep('signin')}>← Volver a iniciar sesión</button>
            </div>
            <p className="auth-note">Si eres menor de 18, no podemos crear tu cuenta.</p>
          </>
        )}

        {step === 'signup' && (
          <>
            <h3 className="auth-title">Crear cuenta</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!canSignup) return;
                const res = createAccount({ name, email, password: pass, birth });
                if (res.ok) {
                  onAuth(res.user);
                  onClose();
                } else {
                  setError(res.error);
                }
              }}
              className="auth-form"
            >
              <label>
                Nombre completo
                <input value={name} onChange={(e) => setName(e.target.value)} required />
              </label>

              <label>
                Correo
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>

              {email && (
                <div className={`duoc-badge ${isDuoc ? 'ok' : ''}`}>
                  {isDuoc
                    ? '¡Correo DUOC UC detectado! Tendrás 20% de descuento permanente.'
                    : 'Tip: si tu correo termina en @duocuc.cl obtendrás 20% de descuento permanente.'}
                </div>
              )}

              <label>
                Contraseña (mín. 6)
                <input
                  type="password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  minLength={6}
                  required
                />
              </label>
              <label>
                Repetir contraseña
                <input
                  type="password"
                  value={pass2}
                  onChange={(e) => setPass2(e.target.value)}
                  minLength={6}
                  required
                />
              </label>

              <label>
                Fecha de nacimiento
                <input
                  type="date"
                  value={birth}
                  onChange={(e) => setBirth(e.target.value)}
                  required
                />
              </label>

              <label className="checkbox-line">
                <input type="checkbox" checked={accept} onChange={(e) => setAccept(e.target.checked)} />
                <span>Acepto los Términos y la Política de Privacidad</span>
              </label>

              <div className="auth-actions">
                <button className="btn" type="submit" disabled={!canSignup}>
                  Crear cuenta
                </button>
                <button className="btn btn-ghost" type="button" onClick={onClose}>Cancelar</button>
                <button className="btn btn-ghost" type="button" onClick={() => setStep('signin')}>← Volver a iniciar sesión</button>
              </div>
              {error && <p className="auth-error">{error}</p>}
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
