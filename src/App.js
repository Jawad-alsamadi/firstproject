import './App.css';

const regions = [
  {
    title: 'Uluru-Kata Tjuta',
    location: 'Northern Territory',
    description:
      'A sandstone monolith glowing red at dawn and dusk, surrounded by spinifex plains and sacred stories that stretch back tens of thousands of years.',
    highlights: ['Desert blooms after rare rains', 'Night skies jeweled with constellations', 'Guided walks sharing Anangu culture'],
  },
  {
    title: 'Daintree Rainforest',
    location: 'Far North Queensland',
    description:
      'The world’s oldest living rainforest where mangroves meet the Coral Sea, alive with cassowaries, tree ferns, and rushing creeks.',
    highlights: ['Boardwalks through fan palms', 'Croc-spotting along the Daintree River', 'Cool freshwater swimming holes'],
  },
  {
    title: 'Great Ocean Road',
    location: 'Victoria',
    description:
      'Wind-carved limestone stacks standing guard over southern swells, with eucalypt forests and sheltered surf towns dotted along the cliffs.',
    highlights: ['Sunset at the Twelve Apostles', 'Koalas lounging in wild gum trees', 'Clifftop hikes above thunderous seas'],
  },
  {
    title: 'Karijini Gorges',
    location: 'Western Australia',
    description:
      'A maze of rust-red chasms cut by emerald pools and paperbark-lined waterfalls in the Pilbara’s ancient rocks.',
    highlights: ['Spider walks through narrow slots', 'Plunging into aquamarine waterholes', 'Stargazing over iron-rich ranges'],
  },
];

const dayMoments = [
  {
    title: 'Soft sunrise',
    detail: 'Mist lifts from eucalyptus valleys, and the bush hums awake under pastel skies.',
  },
  {
    title: 'Midday shimmer',
    detail: 'Heat ripples over salt pans while turquoise reef flats flash with darting fish.',
  },
  {
    title: 'Golden hour',
    detail: 'Spinifex heads ignite with copper light and waves flame orange beneath towering cliffs.',
  },
  {
    title: 'Desert night',
    detail: 'Milky Way arches horizon to horizon, mirrored in still billabongs and remote dunes.',
  },
];

function App() {
  return (
    <div className="app-shell">
      <header className="hero">
        <p className="hero-pill">Land & Story</p>
        <h1>Australia&apos;s Living Landscapes</h1>
        <p className="hero-subtitle">
          Vast deserts, tropical canopies, and roaring southern seas—each region holds deep First Nations stories and evolving ecosystems shaped by time.
        </p>
        <div className="hero-stats">
          <div>
            <span>7.7M km²</span>
            <p>Island continent</p>
          </div>
          <div>
            <span>65,000+ yrs</span>
            <p>Continuous culture</p>
          </div>
          <div>
            <span>10k beaches</span>
            <p>Coastline to wander</p>
          </div>
          <div>
            <span>500+ parks</span>
            <p>Protected lands</p>
          </div>
        </div>
      </header>

      <main>
        <section className="section regions">
          <div className="section-heading">
            <p>Iconic Regions</p>
            <h2>Landscapes that shift with every horizon</h2>
          </div>
          <div className="card-grid">
            {regions.map((region) => (
              <article className="land-card" key={region.title}>
                <div className="card-top">
                  <h3>{region.title}</h3>
                  <p className="region-location">{region.location}</p>
                </div>
                <p>{region.description}</p>
                <ul>
                  {region.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section moments">
          <div className="section-heading">
            <p>Light & Atmosphere</p>
            <h2>Moments that define the day</h2>
          </div>
          <div className="moment-grid">
            {dayMoments.map((moment) => (
              <article className="moment-card" key={moment.title}>
                <h3>{moment.title}</h3>
                <p>{moment.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section stewardship">
          <div className="section-heading">
            <p>Travel Thoughtfully</p>
            <h2>Respect the Country you explore</h2>
          </div>
          <ol className="guidance-list">
            <li>Listen to Traditional Owners and seek guided experiences that support local communities.</li>
            <li>Pack out everything you bring in and tread lightly on fragile alpine, reef, and desert ecosystems.</li>
            <li>Time your journeys with the seasons—wet-season roads, fire management, and wildlife breeding cycles shape safe travel.</li>
            <li>Share the story forward so others understand the cultural and ecological value of these places.</li>
          </ol>
        </section>
      </main>

      <footer>
        Crafted with respect for Country and the many Nations who care for these landscapes.
      </footer>
    </div>
  );
}

export default App;
