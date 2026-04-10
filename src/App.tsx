import styles from "./App.module.css";

export default function App() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <h1 className={styles.brand}>FUNSTACK</h1>
        <p className={styles.tagline}>Modern tools for React apps</p>
        <p className={styles.byline}>
          An open-source framework ecosystem, created by a React expert.
        </p>
      </section>

      {/* Projects */}
      <section className={styles.projects}>
        <h2 className={styles.sectionTitle}>Projects</h2>
        <div className={styles.cards}>
          {/* FUNSTACK Static */}
          <div className={styles.card}>
            <img
              src="/FUNSTACK_Static_Hero_small.png"
              alt="FUNSTACK Static"
              className={styles.cardImage}
            />
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>FUNSTACK Static</h3>
              <p className={styles.cardTagline}>
                A maximally minimal React framework
              </p>
              <p className={styles.cardDescription}>
                Build high-performance Single Page Applications powered by React
                Server Components. Pre-rendered HTML at build time with full SPA
                interactivity&mdash;no server required at runtime.
              </p>
              <div className={styles.cardLinks}>
                <a
                  href="https://static.funstack.work/"
                  className={styles.primaryLink}
                >
                  Documentation
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
                <a
                  href="https://github.com/uhyo/funstack-static"
                  className={styles.secondaryLink}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* FUNSTACK Router */}
          <div className={styles.card}>
            <img
              src="/FUNSTACK_Router_Hero_small.png"
              alt="FUNSTACK Router"
              className={styles.cardImage}
            />
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>FUNSTACK Router</h3>
              <p className={styles.cardTagline}>
                A truly modern router for React SPA
              </p>
              <p className={styles.cardDescription}>
                Built entirely on the modern Navigation API. Native{" "}
                <code>&lt;a&gt;</code> tags just work for client-side
                navigation&mdash;no special Link component needed. Designed for
                async React with seamless transition support.
              </p>
              <div className={styles.cardLinks}>
                <a
                  href="https://router.funstack.work/"
                  className={styles.primaryLink}
                >
                  Documentation
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
                <a
                  href="https://github.com/uhyo/funstack-router"
                  className={styles.secondaryLink}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className={styles.philosophy}>
        <h2>Built on Modern Standards</h2>
        <p>
          FUNSTACK embraces the latest web platform APIs and React
          features&mdash;React Server Components, the Navigation API, and
          more&mdash;to deliver tools that are simple, fast, and
          forward-looking. These projects are designed to work together, giving
          you a cohesive foundation for modern React applications.
        </p>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} FUNSTACK</p>
      </footer>
    </>
  );
}
