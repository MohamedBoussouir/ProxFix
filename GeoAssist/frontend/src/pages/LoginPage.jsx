const MARRAKECH_BG =
  'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=80';

const KOUTOUBIA_BG =
  'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80';

export default function LoginPage({onClick}) {
  return (
    <div className="geo-login-page">
      <style>{`
        .geo-login-page {
          position: relative;
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background-image: url("${MARRAKECH_BG}");
          background-size: cover;
          background-position: center;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          box-sizing: border-box;
        }

        .geo-login-overlay {
          position: fixed;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(7, 37, 94, 0.78) 0%,
            rgba(11, 75, 196, 0.65) 55%,
            rgba(15, 23, 42, 0.78) 100%
          );
          z-index: 0;
        }

        .geo-login-card {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 960px;
          min-height: 520px;
          border-radius: 24px;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #ffffff;
          box-shadow: 0 25px 60px rgba(7, 24, 58, 0.42);
        }

        .geo-login-left {
          background: #ffffff;
          padding: 44px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .geo-login-title {
          font-size: 1.75rem;
          font-weight: 800;
          color: #0f1f3d;
          margin: 0 0 8px 0;
          line-height: 1.25;
        }

        .geo-login-subtitle {
          font-size: 0.95rem;
          color: #1d4ed8;
          line-height: 1.5;
          margin: 0 0 24px 0;
        }

        .geo-login-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .geo-login-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .geo-login-label {
          font-size: 0.88rem;
          font-weight: 600;
          color: #0f1f3d;
        }

        .geo-login-input {
          width: 100%;
          padding: 12px 14px;
          border: 1.5px solid #cbd5e1;
          border-radius: 12px;
          font-size: 0.95rem;
          color: #0f172a;
          background-color: #f8fafc;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }

        .geo-login-input:focus {
          border-color: #0b4bc4;
          background-color: #ffffff;
        }

        .geo-login-btn {
          width: 100%;
          margin-top: 6px;
          padding: 14px 20px;
          border: none;
          border-radius: 12px;
          background-color: #0b4bc4;
          color: #ffffff;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s ease, transform 0.15s ease;
        }

        .geo-login-btn:hover {
          background-color: #093c9e;
        }

        .geo-login-btn:active {
          transform: scale(0.99);
        }

        .geo-login-right {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 36px;
          color: #ffffff;
          background-image: url("${KOUTOUBIA_BG}");
          background-size: cover;
          background-position: center;
        }

        .geo-login-right::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(9, 44, 112, 0.72) 0%,
            rgba(11, 75, 196, 0.82) 100%
          );
          z-index: 0;
        }

        .geo-login-right-content {
          position: relative;
          z-index: 1;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .geo-login-brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        .geo-login-pin-badge {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.18);
          border: 1px solid rgba(255, 255, 255, 0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .geo-login-brand-name {
          font-size: 1.2rem;
          font-weight: 700;
          letter-spacing: 0.3px;
          color: #ffffff;
        }

        .geo-login-right-footer {
          padding-top: 48px;
        }

        .geo-login-right-kicker {
          font-size: 0.78rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #dbeafe;
          margin-bottom: 8px;
        }

        .geo-login-right-slogan {
          font-size: 1.45rem;
          font-weight: 700;
          line-height: 1.3;
          color: #ffffff;
          margin: 0;
        }

        @media (max-width: 768px) {
          .geo-login-page {
            padding: 16px;
          }

          .geo-login-card {
            grid-template-columns: 1fr;
            min-height: auto;
            border-radius: 24px;
          }

          .geo-login-left {
            padding: 28px 24px;
          }

          .geo-login-title {
            font-size: 1.45rem;
          }

          .geo-login-right {
            min-height: 220px;
            padding: 24px;
          }

          .geo-login-right-footer {
            padding-top: 24px;
          }

          .geo-login-right-slogan {
            font-size: 1.2rem;
          }
        }
      `}</style>

      <div className="geo-login-overlay" aria-hidden="true" />

      <main className="geo-login-card">
        <section className="geo-login-left" aria-label="Formulaire de connexion">
          <h1 className="geo-login-title">Connexion</h1>
          <p className="geo-login-subtitle">
            Entrez vos identifiants pour accéder à votre espace GeoAssist.
          </p>

          <form className="geo-login-form">
            <div className="geo-login-field">
              <label className="geo-login-label" htmlFor="email">
                Adresse e-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="geo-login-input"
                placeholder="client@geoassist.test"
              />
            </div>

            <div className="geo-login-field">
              <label className="geo-login-label" htmlFor="password">
                Mot de passe
              </label>
              <input
                id="password"
                name="password"
                type="password"
                className="geo-login-input"
                placeholder="••••••••"
              />
            </div>

            <button type="submit" onClick={(e) => {onClick(e)}} className="geo-login-btn">
              Se connecter
            </button>
          </form>
        </section>

        <section className="geo-login-right" aria-label="Présentation GeoAssist">
          <div className="geo-login-right-content">
            <div className="geo-login-brand">
              <span className="geo-login-pin-badge" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21s-6-5.35-6-10a6 6 0 1 1 12 0c0 4.65-6 10-6 10z" />
                  <circle cx="12" cy="11" r="2.2" />
                </svg>
              </span>
              <span className="geo-login-brand-name">GeoAssist</span>
            </div>

            <div className="geo-login-right-footer">
              <div className="geo-login-right-kicker">Koutoubia • Terrain &amp; Cartographie</div>
              <p className="geo-login-right-slogan">
                Suivi géolocalisé des interventions sur le terrain en temps réel.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}