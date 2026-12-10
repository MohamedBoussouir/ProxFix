const MARRAKECH_BG =
  'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=80';

const KOUTOUBIA_BG =
  'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80';

export default function HomePage() {
  return (
    <div className="geo-home-page">
      <style>{`
        .geo-home-page {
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

        .geo-home-overlay {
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

        .geo-home-card {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 960px;
          min-height: 500px;
          border-radius: 24px;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #ffffff;
          box-shadow: 0 25px 60px rgba(7, 24, 58, 0.42);
        }

        .geo-home-left-login {
          background: #ffffff;
          padding: 44px 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .geo-home-title {
          font-size: 1.75rem;
          font-weight: 800;
          color: #0f1f3d;
          margin: 0 0 12px 0;
          line-height: 1.25;
        }

        .geo-home-subtitle {
          font-size: 0.98rem;
          color: #1d4ed8;
          line-height: 1.6;
          margin: 0 0 28px 0;
        }

        .geo-home-cta {
          width: 100%;
          padding: 14px 20px;
          border: none;
          border-radius: 12px;
          background-color: #0b4bc4;
          color: #ffffff;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s ease, transform 0.15s ease;
          text-align: center;
          text-decoration: none;
          display: inline-block;
          box-sizing: border-box;
        }

        .geo-home-cta:hover {
          background-color: #093c9e;
        }

        .geo-home-cta:active {
          transform: scale(0.99);
        }

        .geo-home-right-visual {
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

        .geo-home-right-visual::before {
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

        .geo-home-visual-content {
          position: relative;
          z-index: 1;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .geo-home-brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        .geo-home-pin-badge {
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

        .geo-home-brand-name {
          font-size: 1.2rem;
          font-weight: 700;
          letter-spacing: 0.3px;
          color: #ffffff;
        }

        .geo-home-visual-footer {
          padding-top: 48px;
        }

        .geo-home-visual-kicker {
          font-size: 0.78rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #dbeafe;
          margin-bottom: 8px;
        }

        .geo-home-visual-slogan {
          font-size: 1.45rem;
          font-weight: 700;
          line-height: 1.3;
          color: #ffffff;
          margin: 0;
        }

        @media (max-width: 768px) {
          .geo-home-page {
            padding: 16px;
          }

          .geo-home-card {
            grid-template-columns: 1fr;
            min-height: auto;
            border-radius: 24px;
          }

          .geo-home-left-login {
            padding: 28px 24px;
          }

          .geo-home-title {
            font-size: 1.45rem;
          }

          .geo-home-right-visual {
            min-height: 220px;
            padding: 24px;
          }

          .geo-home-visual-footer {
            padding-top: 24px;
          }

          .geo-home-visual-slogan {
            font-size: 1.2rem;
          }
        }
      `}</style>

      <div className="geo-home-overlay" aria-hidden="true" />

      <main className="geo-home-card">
        
        <section className="geo-home-left-login" aria-label="Accès à la plateforme">
          <h1 className="geo-home-title">Bienvenue sur GeoAssist</h1>
          <p className="geo-home-subtitle">
            Connectez-vous pour accéder à la carte interactive, suivre vos sites et gérer vos
            interventions techniques.
          </p>

          <a href="/login" className="geo-home-cta">
            Se connecter
          </a>
        </section>

        
        <section className="geo-home-right-visual" aria-label="Présentation GeoAssist">
          <div className="geo-home-visual-content">
            <div className="geo-home-brand">
              <span className="geo-home-pin-badge" aria-hidden="true">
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
              <span className="geo-home-brand-name">GeoAssist</span>
            </div>

            <div className="geo-home-visual-footer">
              <div className="geo-home-visual-kicker">Koutoubia • Terrain &amp; Cartographie</div>
              <p className="geo-home-visual-slogan">
                Suivi géolocalisé des interventions sur le terrain en temps réel.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}