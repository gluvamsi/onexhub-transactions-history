const FILTERS = [
  'All applications (7)',
  'Recently used (3)',
  'Favorites (0)',
  'Category 1 (1)',
  'Category 2 (2)',
  'Category 3 (1)',
  'Category 4 (1)',
  'Category 5 (1)',
  'Category 6 (1)',
];

const APPLICATIONS = [
  { title: 'POS', opened: 'Last opened: Oct 10, 2026', accent: 'rust' },
  { title: 'Transaction History', opened: 'Last opened: Today 5:20 PM', accent: 'pink' },
  { title: 'Title', opened: 'Last opened: Nov 4, 2026', accent: 'blue' },
  { title: 'Title', opened: 'Last opened: Nov 2, 2026', accent: 'green' },
  { title: 'Title', opened: 'Last opened: Yesterday', accent: 'purple' },
  { title: 'Title', opened: 'Last opened: Nov 4, 2026', accent: 'blue' },
  { title: 'Title', opened: 'Last opened: Nov 2, 2026', accent: 'green' },
  { title: 'Title', opened: 'Last opened: Today 5:20 PM', accent: 'purple' },
];

function SearchReference() {
  return (
    <div aria-hidden="true" className="hub-search-reference">
      <span className="hub-search-reference__field">
        <svg viewBox="0 0 20 20" fill="none">
          <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.8" />
        </svg>
        <span>Find your application</span>
      </span>
      <span className="hub-search-reference__go">Go</span>
    </div>
  );
}

function ViewModeReference() {
  return (
    <span aria-hidden="true" className="hub-view-mode-reference">
      <span className="hub-view-mode-reference__selected">
        <svg viewBox="0 0 20 20" fill="none">
          <rect x="3" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="12" y="3" width="5" height="5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="3" y="12" width="5" height="5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="12" y="12" width="5" height="5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </span>
      <span>
        <svg viewBox="0 0 20 20" fill="none">
          <path d="M8 4h9M8 10h9M8 16h9" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="4" cy="4" r="1" fill="currentColor" />
          <circle cx="4" cy="10" r="1" fill="currentColor" />
          <circle cx="4" cy="16" r="1" fill="currentColor" />
        </svg>
      </span>
    </span>
  );
}

function ApplicationCard({
  title,
  opened,
  accent,
}: (typeof APPLICATIONS)[number]) {
  return (
    <article className={`application-card application-card--${accent}`}>
      <h3 className="application-card__title">{title}</h3>
      <p className="application-card__description">
        Short 2 line description can be added here for each application.
      </p>
      <span className="application-card__opened">{opened}</span>
      <svg aria-hidden="true" className="application-card__favorite" viewBox="0 0 20 20" fill="none">
        <path
          d="M10 17s-7-4.5-7-9a3.8 3.8 0 0 1 7-2 3.8 3.8 0 0 1 7 2c0 4.5-7 9-7 9Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    </article>
  );
}

export function OneXHubLanding() {
  return (
    <>
      <section aria-labelledby="hub-landing-title" className="hub-hero">
        <div className="hub-hero__copy">
          <p className="hub-home__welcome">WELCOME, JOHN SMITH</p>
          <h1 id="hub-landing-title">What would you like to work on today?</h1>
          <p className="hub-hero__supporting-copy">
            Search across applications, tools, and resources.
          </p>
        </div>
        <SearchReference />
      </section>

      <section aria-labelledby="applications-title" className="applications-section">
        <h2 id="applications-title">Applications</h2>
        <div className="applications-toolbar">
          <div aria-hidden="true" className="application-filters-reference">
            {FILTERS.map((filter, index) => (
              <span
                className={index === 0 ? 'application-filter application-filter--selected' : 'application-filter'}
                key={filter}
              >
                {filter}
              </span>
            ))}
          </div>
          <ViewModeReference />
        </div>

        <div className="application-grid">
          {APPLICATIONS.map((application, index) => (
            <ApplicationCard {...application} key={`${application.title}-${index}`} />
          ))}
        </div>
      </section>
    </>
  );
}
