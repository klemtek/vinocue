import React from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  Bell,
  Calculator,
  Check,
  ChevronDown,
  CircleDollarSign,
  Droplets,
  Gift,
  GlassWater,
  Headphones,
  MapPin,
  Menu,
  Minus,
  Music,
  Package,
  Play,
  Plus,
  Radio,
  RotateCcw,
  Search,
  ShoppingCart,
  UserRound,
  Volume2,
  Wine
} from "lucide-react";
import "./styles.css";

const songs = [
  "Champagne Signal",
  "Golden Hour Toast",
  "Cabernet No. 5",
  "Last Glass Waltz",
  "Host Mode"
];

const assetPath = (path) => `${import.meta.env.BASE_URL}${path}`;

const charms = [
  { id: "cabernet", name: "Cabernet", tone: "Merlot Bell", battery: 100, finish: "Platinum Grape" },
  { id: "rose", name: "Rose Table", tone: "Soft Clink", battery: 86, finish: "Rose Gold Grape" },
  { id: "sparkling", name: "Sparkling 3", tone: "Bright Pop", battery: 93, finish: "Gold Cluster" }
];

const faqs = [
  {
    q: "How does VinoCue work?",
    a: "Each charm pairs RFID/NFC identity with a rechargeable low-energy finder module. The app remembers the charm, sends a find cue, and lets you attach a song to that glass."
  },
  {
    q: "Can the charm actually make noise?",
    a: "Yes. The charm uses a small piezo chime for a short signature sound, so guests can identify their glass without checking every stem."
  },
  {
    q: "Why is the 6-pack $49.99?",
    a: "Six singles would be $59.94. The Party Pack is $49.99 because the six-pack improves unit economics while still including six metallic grape-cluster charms, the tray, host presets, and gift packaging."
  },
  {
    q: "Is VinoCue waterproof?",
    a: "It is designed for splashes and hand-wash moments. Remove it before dishwashing or soaking."
  }
];

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);
}

function chime() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const context = new AudioContext();
  const now = context.currentTime;
  const gain = context.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.22, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.92);
  gain.connect(context.destination);

  [523.25, 659.25, 783.99].forEach((frequency, index) => {
    const osc = context.createOscillator();
    osc.type = index === 1 ? "triangle" : "sine";
    osc.frequency.setValueAtTime(frequency, now + index * 0.12);
    osc.connect(gain);
    osc.start(now + index * 0.12);
    osc.stop(now + 0.95);
  });
}

function App() {
  const [selectedCharmId, setSelectedCharmId] = React.useState(charms[0].id);
  const [song, setSong] = React.useState(songs[0]);
  const [customSong, setCustomSong] = React.useState("");
  const [status, setStatus] = React.useState("Ready to find your glass.");
  const [isSongPlaying, setIsSongPlaying] = React.useState(false);
  const [cart, setCart] = React.useState({ single: 0, party: 1 });
  const [singleQty, setSingleQty] = React.useState(1);
  const [partyQty, setPartyQty] = React.useState(1);
  const [tiltCount, setTiltCount] = React.useState(7);
  const [sipSize, setSipSize] = React.useState(0.7);
  const [waterOz, setWaterOz] = React.useState(8);
  const selectedCharm = charms.find((item) => item.id === selectedCharmId);
  const assignedSong = customSong.trim() || song;
  const estimatedGlasses = Number(((tiltCount * sipSize) / 5).toFixed(1));
  const hydrationTarget = Math.max(8, Math.ceil(estimatedGlasses * 8));
  const hydrationProgress = Math.min(100, Math.round((waterOz / hydrationTarget) * 100));
  const subtotal = cart.single * 9.99 + cart.party * 49.99;

  function addToCart(type, quantity) {
    setCart((current) => ({ ...current, [type]: current[type] + quantity }));
    setStatus(`${type === "party" ? "Party Pack" : "Single Charm"} added to cart.`);
  }

  function playFind() {
    setStatus(`${selectedCharm.name} is pulsing teal from the table.`);
  }

  function playChime() {
    chime();
    setStatus(`${selectedCharm.tone} sent to ${selectedCharm.name}.`);
  }

  function playSong() {
    setIsSongPlaying(true);
    setStatus(`Playing "${assignedSong}" to ${selectedCharm.name}.`);
    window.setTimeout(() => setIsSongPlaying(false), 4200);
  }

  function logTilt() {
    setTiltCount((current) => current + 1);
    setStatus(`Tilt detected from ${selectedCharm.name}. Drink count and hydration updated.`);
  }

  function resetCounter() {
    setTiltCount(0);
    setWaterOz(0);
    setStatus(`${selectedCharm.name} counter reset for a fresh toast.`);
  }

  return (
    <main>
      <Header cartCount={cart.single + cart.party} />
      <Hero
        addToCart={() => addToCart("party", 1)}
        status={status}
        isSongPlaying={isSongPlaying}
        assignedSong={assignedSong}
        estimatedGlasses={estimatedGlasses}
      />
      <ProofBand />
      <HowItWorks />
      <AppDemo
        selectedCharmId={selectedCharmId}
        setSelectedCharmId={setSelectedCharmId}
        selectedCharm={selectedCharm}
        song={song}
        setSong={setSong}
        customSong={customSong}
        setCustomSong={setCustomSong}
        assignedSong={assignedSong}
        status={status}
        isSongPlaying={isSongPlaying}
        onFind={playFind}
        onChime={playChime}
        onSong={playSong}
        tiltCount={tiltCount}
        sipSize={sipSize}
        setSipSize={setSipSize}
        waterOz={waterOz}
        setWaterOz={setWaterOz}
        estimatedGlasses={estimatedGlasses}
        hydrationTarget={hydrationTarget}
        hydrationProgress={hydrationProgress}
        onTilt={logTilt}
        onResetCounter={resetCounter}
      />
      <Shop
        singleQty={singleQty}
        setSingleQty={setSingleQty}
        partyQty={partyQty}
        setPartyQty={setPartyQty}
        addToCart={addToCart}
        cart={cart}
        subtotal={subtotal}
      />
      <FinanceMath />
      <Faq />
      <Footer />
    </main>
  );
}

function Header({ cartCount }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="VinoCue home">
        <span className="brand-word">VinoCue</span>
        <span className="brand-signal" aria-hidden="true">
          <Radio size={16} />
        </span>
      </a>
      <nav aria-label="Primary navigation">
        <a href="#how">How It Works</a>
        <a href="#app">App</a>
        <a href="#shop">Shop</a>
        <a href="#faq">FAQ</a>
      </nav>
      <div className="header-actions">
        <button className="icon-button" aria-label="Account">
          <UserRound size={19} />
        </button>
        <a className="cart-button" href="#shop" aria-label={`${cartCount} items in cart`}>
          <ShoppingCart size={20} />
          <span>{cartCount}</span>
        </a>
        <button className="menu-button" aria-label="Menu">
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
}

function Hero({ addToCart, status, isSongPlaying, assignedSong, estimatedGlasses }) {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <h1>Never lose your glass again.</h1>
        <p>
          VinoCue is the high-tech RFID wine charm that helps you find your
          glass, plays a unique chime, counts tilt-based pours, and turns a
          metallic grape charm into every guest's signature toast.
        </p>
        <div className="hero-actions">
          <button className="primary-button" onClick={addToCart}>
            <ShoppingCart size={20} />
            Shop VinoCue
          </button>
          <a className="secondary-button" href="#app">
            <Play size={20} />
            Try the app demo
          </a>
        </div>
      </div>
      <div className="hero-visual" aria-label="VinoCue charm clipped to a wine glass">
        <img
          className="glass-render"
          src={assetPath("assets/vinocue-glass-charm.png")}
          alt="A VinoCue smart charm clipped to the stem of a wine glass."
        />
        <div className="phone-mockup">
          <div className="phone-top">
            <span>9:41</span>
            <span>VinoCue</span>
            <Volume2 size={16} />
          </div>
          <div className="phone-product">
            <div className="mini-charm">
              <span />
            </div>
            <div>
              <small>My Charm</small>
              <strong>Cabernet</strong>
              <span className="battery">Platinum grape · 100%</span>
            </div>
          </div>
          <PhoneAction icon={<MapPin size={22} />} title="Find My Glass" text="Locate your charm" />
          <PhoneAction icon={<Activity size={22} />} title="Drink Counter" text={`${estimatedGlasses} glasses estimated`} />
          <PhoneAction icon={<Music size={22} />} title="Assign Song" text={assignedSong} />
          <PhoneAction
            icon={<Play size={22} />}
            title={isSongPlaying ? "Playing Now" : "Play Song"}
            text={isSongPlaying ? "Sending to charm" : status}
          />
        </div>
      </div>
    </section>
  );
}

function PhoneAction({ icon, title, text }) {
  return (
    <div className="phone-action">
      <span>{icon}</span>
      <div>
        <strong>{title}</strong>
        <small>{text}</small>
      </div>
      <ChevronDown size={18} />
    </div>
  );
}

function ProofBand() {
  return (
    <section className="proof-band" aria-label="Celebration proof">
      <Wine size={36} />
      <p>As Seen at Damon Toth's Champagne Celebration</p>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: <GlassWater size={34} />,
      title: "Clip It",
      text: "Attach a metallic grape-cluster charm before the first pour."
    },
    {
      icon: <Search size={34} />,
      title: "Find It",
      text: "Open the app and make the selected charm pulse from the table."
    },
    {
      icon: <Activity size={34} />,
      title: "Tilt It",
      text: "Every drinking tilt updates your estimated glass count."
    },
    {
      icon: <Music size={34} />,
      title: "Make It Yours",
      text: "Tag the charm to a favorite song and play it back on demand."
    },
    {
      icon: <Droplets size={34} />,
      title: "Hydrate",
      text: "The app turns wine count into a simple water target."
    }
  ];

  return (
    <section className="section how" id="how">
      <div className="section-heading">
        <span>How It Works</span>
        <h2>From mystery glass to smarter hosting in seconds.</h2>
      </div>
      <div className="step-grid">
        {steps.map((step, index) => (
          <article className="step" key={step.title}>
            <div className="step-number">{index + 1}</div>
            <div className="step-icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function AppDemo({
  selectedCharmId,
  setSelectedCharmId,
  selectedCharm,
  song,
  setSong,
  customSong,
  setCustomSong,
  assignedSong,
  status,
  isSongPlaying,
  onFind,
  onChime,
  onSong,
  tiltCount,
  sipSize,
  setSipSize,
  waterOz,
  setWaterOz,
  estimatedGlasses,
  hydrationTarget,
  hydrationProgress,
  onTilt,
  onResetCounter
}) {
  return (
    <section className="section app-section" id="app">
      <div className="app-copy">
        <span>App Demo</span>
        <h2>Your glass. Your chime. Your count.</h2>
        <p>
          Select a charm, tag it to a track, and send either a quick chime or a
          personal song cue. Tilt sensing estimates how many glasses you have
          had, then turns that count into a simple hydration target.
        </p>
        <div className="status-card">
          <Headphones size={22} />
          <div>
            <strong>{isSongPlaying ? "Now playing" : "Charm status"}</strong>
            <span>{isSongPlaying ? assignedSong : status}</span>
          </div>
        </div>
      </div>
      <div className="app-panel">
        <div className="app-panel-top">
          <div>
            <small>Selected Charm</small>
            <select
              value={selectedCharmId}
              onChange={(event) => setSelectedCharmId(event.target.value)}
              aria-label="Select charm"
            >
              {charms.map((charm) => (
                <option value={charm.id} key={charm.id}>
                  {charm.name}
                </option>
              ))}
            </select>
          </div>
          <span className="battery-pill">{selectedCharm.battery}%</span>
        </div>
        <div className="finish-line">{selectedCharm.finish} finish</div>
        <div className="signal-ring" aria-hidden="true">
          <div className="charm-core">
            <span />
          </div>
        </div>
        <div className="song-row">
          <label htmlFor="song-select">Favorite song</label>
          <select
            id="song-select"
            value={song}
            onChange={(event) => setSong(event.target.value)}
          >
            {songs.map((track) => (
              <option key={track}>{track}</option>
            ))}
          </select>
        </div>
        <label className="custom-song" htmlFor="custom-song">
          <span>Or type any song</span>
          <input
            id="custom-song"
            value={customSong}
            onChange={(event) => setCustomSong(event.target.value)}
            placeholder="e.g. your dinner playlist opener"
          />
        </label>
        <div className="demo-actions">
          <button onClick={onFind} data-testid="find-glass">
            <MapPin size={20} />
            Find
          </button>
          <button onClick={onChime} data-testid="play-chime">
            <Bell size={20} />
            Chime
          </button>
          <button onClick={onSong} data-testid="play-song">
            <Play size={20} />
            Play Song
          </button>
        </div>
        <div className="drink-counter">
          <div className="counter-topline">
            <div>
              <small>Tilt Counter</small>
              <strong>{tiltCount} tilts</strong>
            </div>
            <div>
              <small>Estimated</small>
              <strong>{estimatedGlasses} glasses</strong>
            </div>
          </div>
          <button className="tilt-button" onClick={onTilt} data-testid="simulate-tilt">
            <Activity size={20} />
            Simulate Glass Tilt
          </button>
          <label className="sip-slider" htmlFor="sip-size">
            <span>Average sip size: {sipSize.toFixed(1)} oz</span>
            <input
              id="sip-size"
              type="range"
              min="0.3"
              max="1.2"
              step="0.1"
              value={sipSize}
              onChange={(event) => setSipSize(Number(event.target.value))}
            />
          </label>
          <div className="hydration-card">
            <div className="hydration-ring" style={{ "--progress": `${hydrationProgress}%` }}>
              <Droplets size={24} />
            </div>
            <div>
              <small>Hydration Calculator</small>
              <strong>{waterOz} / {hydrationTarget} oz water</strong>
              <span>Target is 8 oz water per estimated glass.</span>
            </div>
          </div>
          <div className="counter-actions">
            <button
              onClick={() => setWaterOz((current) => Math.min(hydrationTarget, current + 8))}
              data-testid="add-water"
            >
              <Droplets size={18} />
              Add 8 oz Water
            </button>
            <button onClick={onResetCounter} data-testid="reset-counter">
              <RotateCcw size={18} />
              Reset
            </button>
          </div>
        </div>
        <div className={`wave-track ${isSongPlaying ? "playing" : ""}`}>
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}

function Shop({
  singleQty,
  setSingleQty,
  partyQty,
  setPartyQty,
  addToCart,
  cart,
  subtotal
}) {
  return (
    <section className="section shop" id="shop">
      <div className="section-heading">
        <span>Shop VinoCue</span>
        <h2>Singles for guests. Party Packs for hosts.</h2>
      </div>
      <div className="shop-grid">
        <ProductCard
          title="Single Charm"
          description="Perfect for trying one metallic grape finish or replacing a guest charm."
          price={9.99}
          image={assetPath("assets/vinocue-glass-charm.png")}
          imageAlt="Single VinoCue charm on a wine glass."
          quantity={singleQty}
          setQuantity={setSingleQty}
          onAdd={() => addToCart("single", singleQty)}
          bullets={["Metallic grape-cluster design", "Rechargeable finder chime", "Tilt drink counter sync"]}
        />
        <ProductCard
          featured
          title="Party Pack"
          description="Six metallic grape finishes plus the shared charging/coaster tray."
          price={49.99}
          image={assetPath("assets/vinocue-party-pack.png")}
          imageAlt="Six VinoCue charms in a shared charging tray."
          quantity={partyQty}
          setQuantity={setPartyQty}
          onAdd={() => addToCart("party", partyQty)}
          testId="add-party-pack"
          bullets={["Gold, platinum, silver, rose gold, merlot, and champagne", "Shared charging/coaster tray", "Hydration and host presets", "Gift-ready packaging"]}
        />
        <aside className="cart-summary" aria-label="Cart summary">
          <div className="cart-title">
            <ShoppingCart size={22} />
            <h3>Cart</h3>
          </div>
          <CartLine label="Single Charm" quantity={cart.single} price={9.99} />
          <CartLine label="Party Pack" quantity={cart.party} price={49.99} />
          <div className="cart-total">
            <span>Subtotal</span>
            <strong>{money(subtotal)}</strong>
          </div>
          <button className="primary-button wide">
            <ShoppingCart size={20} />
            Checkout
          </button>
          <p>Ships with setup cards, table tags, and app pairing instructions.</p>
        </aside>
      </div>
    </section>
  );
}

function ProductCard({
  title,
  description,
  price,
  image,
  imageAlt,
  quantity,
  setQuantity,
  onAdd,
  bullets,
  testId,
  featured = false
}) {
  return (
    <article className={`product-card ${featured ? "featured" : ""}`}>
      {featured && <span className="feature-ribbon">Party Pack</span>}
      <div className="product-image-frame">
        <img src={image} alt={imageAlt} />
      </div>
      <div className="product-copy">
        <h3>{title}</h3>
        <p>{description}</p>
        <strong className="price">{money(price)}</strong>
        <ul>
          {bullets.map((bullet) => (
            <li key={bullet}>
              <Check size={17} />
              {bullet}
            </li>
          ))}
        </ul>
        <div className="buy-row">
          <Quantity value={quantity} setValue={setQuantity} />
          <button className="primary-button compact" onClick={onAdd} data-testid={testId}>
            <ShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

function Quantity({ value, setValue }) {
  return (
    <div className="quantity">
      <button
        type="button"
        onClick={() => setValue(Math.max(1, value - 1))}
        aria-label="Decrease quantity"
      >
        <Minus size={17} />
      </button>
      <span>{value}</span>
      <button
        type="button"
        onClick={() => setValue(value + 1)}
        aria-label="Increase quantity"
      >
        <Plus size={17} />
      </button>
    </div>
  );
}

function CartLine({ label, quantity, price }) {
  return (
    <div className="cart-line">
      <span>{label}</span>
      <strong>
        {quantity} x {money(price)}
      </strong>
    </div>
  );
}

function FinanceMath() {
  const metrics = [
    {
      icon: <CircleDollarSign size={30} />,
      title: "Healthy single margin",
      text: "$9.99 price on an estimated $3.80 landed cost leaves about $6.19 gross profit per charm."
    },
    {
      icon: <Package size={30} />,
      title: "Party Pack value",
      text: "$49.99 covers six metallic grape charms, a shared charging/coaster tray, hydration presets, and premium packaging."
    },
    {
      icon: <Gift size={30} />,
      title: "Real bundle math",
      text: "Six loose singles are $59.94, so the Party Pack saves $9.95 while giving hosts the tray and full metallic finish set."
    },
    {
      icon: <Calculator size={30} />,
      title: "Hostable repeat purchase",
      text: "Singles refill the party set; the tray bundle creates a giftable anchor product with stronger checkout value."
    }
  ];

  return (
    <section className="finance-section">
      <div className="finance-copy">
        <GlassWater size={48} />
        <h2>Pricing that can survive the pitch.</h2>
        <p>
          The Party Pack is positioned as the complete host kit and a real
          bundle savings play. The $49.99 anchor is believable because six
          singles cost $59.94, while $9.99 keeps the single charm giftable.
        </p>
      </div>
      <div className="finance-grid">
        {metrics.map((metric) => (
          <article key={metric.title}>
            <span>{metric.icon}</span>
            <h3>{metric.title}</h3>
            <p>{metric.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const [openIndex, setOpenIndex] = React.useState(0);

  return (
    <section className="section faq" id="faq">
      <div className="section-heading">
        <span>FAQ</span>
        <h2>Everything a host asks before the first pour.</h2>
      </div>
      <div className="faq-list">
        {faqs.map((item, index) => (
          <article className="faq-item" key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              aria-expanded={openIndex === index}
            >
              {item.q}
              <ChevronDown size={20} />
            </button>
            {openIndex === index && <p>{item.a}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <a className="brand footer-brand" href="#top" aria-label="VinoCue home">
          <span className="brand-word">VinoCue</span>
          <span className="brand-signal" aria-hidden="true">
            <Radio size={16} />
          </span>
        </a>
        <p>
          Metallic grape-cluster RFID wine charms that help you find your
          glass, play a chime, and make every toast unforgettable.
        </p>
      </div>
      <div>
        <h3>Shop</h3>
        <a href="#shop">Single Charm</a>
        <a href="#shop">Party Pack</a>
        <a href="#app">App Demo</a>
      </div>
      <div>
        <h3>Support</h3>
        <a href="#faq">FAQ</a>
        <a href="#how">Setup</a>
        <a href="#shop">Shipping</a>
      </div>
      <form className="footer-form">
        <h3>Stay in the Know</h3>
        <label htmlFor="email">Email address</label>
        <input id="email" type="email" placeholder="Email address" />
        <button type="button">Subscribe</button>
      </form>
    </footer>
  );
}

createRoot(document.getElementById("root")).render(<App />);
