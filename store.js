/* Sexy Solutions — Shared Client-Side CMS, Commerce & Community Store */
(function () {
  const KEYS = {
    settings: "ss_settings_v4",
    articles: "ss_blogs_v4",
    stories: "ss_stories_v4",
    orders: "ss_orders_v4",
    subscribers: "ss_subscribers_v4",
    country: "ss_country_v4",
    adminAuth: "ss_admin_auth_v2"
  };

  const COUNTRIES = {
    Philippines: { code: "PH", currency: "PHP", symbol: "₱", oldPrice: 11870, price: 9490, shipping: "Complimentary nationwide shipping", eta: "2–4 business days" },
    Singapore: { code: "SG", currency: "SGD", symbol: "S$", oldPrice: 272, price: 218, shipping: "Complimentary courier delivery", eta: "2–3 business days" },
    "United States": { code: "US", currency: "USD", symbol: "$", oldPrice: 205, price: 164, shipping: "Tracked standard delivery", eta: "4–6 business days" },
    Other: { code: "INTL", currency: "USD", symbol: "$", oldPrice: 205, price: 164, shipping: "Available across 50 countries", eta: "5–9 business days" }
  };

  const ASSETS = [
    { path: "assets/studio-morning-mate.jpg", label: "Morning Lemon Ginger Mate (Studio)" },
    { path: "assets/studio-fiber-ritual.jpg", label: "Pre-Meal Fiber Ritual (Studio)" },
    { path: "assets/studio-berry-pour.jpg", label: "Mixed Berry Pour (Studio)" },
    { path: "assets/studio-classic-citrus.jpg", label: "Classic Citrus Pour (Studio)" },
    { path: "assets/studio-duo-kit.jpg", label: "30-Day Feel Great Duo Kit (Studio)" },
    { path: "assets/community-gathering.jpg", label: "Community Gathering (Full-Length)" },
    { path: "assets/layers/layer-6.png", label: "Official Fiber Matrix & Yerba Mate Sachets" },
    { path: "assets/layers/layer-7.png", label: "Official Mixed Berry Bottle" },
    { path: "assets/cristalle-story.jpg", label: "Cristalle at home" },
    { path: "assets/suzette.jpg", label: "Suzette by the shore" },
    { path: "assets/jems.jpg", label: "Jems daily rhythm" },
    { path: "assets/ara.jpg", label: "Ara outdoors" },
    { path: "assets/kristin.jpg", label: "Kristin on the court" }
  ];

  const DEFAULT_SETTINGS = {
    announcementEnabled: false,
    announcementText: "New flavour: Special Fiber Matrix Mixed Berry is now included in the 30-Day Feel Great Duo.",
    heroLineTop: "Small rituals for",
    heroLineBottom: "fuller, steadier days.",
    heroTagline: "Two daily essentials shared by Cristalle Belo — Yerba Mate for a clean morning lift and Special Fiber Matrix before your main meal.",
    heroEmphasis: "Not doing more. Just feeling better.",
    offerTitleTop: "I’m sharing this",
    offerTitleEm: "with you.",
    offerSummary: "Available in 50 countries all over the world. A 30-day Feel Great Duo pairing Lemon Ginger Yerba Mate with Special Fiber Matrix — no strict diets, no complicated routines.",
    discountLabel: "20% off",
    phOldPrice: 11870,
    phPrice: 9490,
    mixedBerryAvailable: true
  };

  const SEED_BLOGS = [
    {
      slug: "a-morning-that-belongs-to-you",
      number: "01",
      title: "A morning that belongs to you",
      summary: "Five quiet minutes, a warm cup of Yerba Mate, and a steadier start.",
      category: "Morning Ritual",
      minutes: 4,
      date: "2026-11-18",
      image: "assets/studio-morning-mate.jpg",
      status: "published",
      body: `<p>Before the inbox opens and the day asks for ten decisions at once, there is usually a five-minute window that nobody else has claimed yet. Most of us hand it straight to a phone screen.</p>
<h2>Start with warmth, not urgency</h2>
<p>Cristalle’s morning mix starts simple: warm water, Lemon Ginger Yerba Mate, and a quiet seat away from notifications. The goal is not an elaborate wellness performance — it is a clean, steady lift that feels lighter than a jittery third coffee.</p>
<ul>
<li>Keep one favourite glass or mug dedicated to your morning mix so there is zero friction.</li>
<li>Take the first three sips before checking messages.</li>
<li>Notice how your energy holds through late morning compared to a rushed start.</li>
</ul>
<blockquote>“It’s not about doing more. It’s about feeling better.”</blockquote>`
    },
    {
      slug: "finding-your-own-rhythm",
      number: "02",
      title: "Finding your own rhythm",
      summary: "How two daily anchors stay effortless across busy travel and work weeks.",
      category: "Daily Rhythm",
      minutes: 5,
      date: "2026-11-10",
      image: "assets/cristalle-story.jpg",
      status: "published",
      body: `<p>Every schedule has seasons — school runs, back-to-back meetings, travel weeks, and slow Sundays. Routines break when they demand perfection from an imperfect week.</p>
<h2>Anchor to moments that already happen</h2>
<p>Instead of setting five alarms, attach each half of the Feel Great Duo to anchors that never disappear: waking up and sitting down for your main meal.</p>
<ul>
<li><strong>Morning anchor:</strong> Mix Yerba Mate hot or cold while the house is still waking up.</li>
<li><strong>Pre-meal pause:</strong> Ten to fifteen minutes before lunch or dinner, shake Special Fiber Matrix with cold water and enjoy right away.</li>
</ul>
<p>Missed a day while travelling? Pick it right back up at the next meal without guilt. Consistency is a rhythm, not a streak counter.</p>`
    },
    {
      slug: "making-space-for-the-good-stuff",
      number: "03",
      title: "Making space for the good stuff",
      summary: "Why simple habits outlast complicated wellness plans.",
      category: "Mindful Living",
      minutes: 4,
      date: "2026-10-28",
      image: "assets/studio-fiber-ritual.jpg",
      status: "published",
      body: `<p>Feeling good is rarely loud. You notice it in the small, ordinary stretches of an afternoon — staying clear-headed through a late meeting, having energy left for dinner with family, and feeling comfortable in your own pace.</p>
<h2>Why simple beats complicated</h2>
<p>When a routine only asks for two thoughtful moments a day, you spend less mental energy tracking rules and more energy actually living the day you planned.</p>
<blockquote>“Because when you feel light, energized, and confident, you don’t just survive your day — you own it.”</blockquote>`
    },
    {
      slug: "inside-the-mixed-berry-moment",
      number: "04",
      title: "Meet your Mixed Berry moment",
      summary: "The bright new Special Fiber Matrix pour and how to shake it cold.",
      category: "Flavours",
      minutes: 3,
      date: "2026-11-22",
      image: "assets/studio-berry-pour.jpg",
      status: "published",
      body: `<p>For anyone who loves a bright, refreshing pour before lunch, Special Fiber Matrix now comes in Mixed Berry. It dissolves smoothly in chilled water and turns your pre-meal pause into something you genuinely look forward to.</p>
<h2>Quick mix tip</h2>
<ul>
<li>Use 250–300 ml of cold water in a shaker bottle.</li>
<li>Shake briskly for 10 seconds and enjoy immediately before it thickens.</li>
<li>Follow with a few sips of plain water if you like an extra-crisp finish.</li>
</ul>`
    }
  ];

  const SEED_STORIES = [
    {
      id: "story-suzette",
      name: "Suzette",
      subtitle: "A story from the shore",
      tag: "Morning Energy",
      location: "Cebu, PH",
      image: "assets/suzette.jpg",
      quote: "I used to crash hard by 2 p.m. Trading my second iced coffee for the morning Yerba Mate gave me steady energy without the afternoon jitters.",
      routine: "Lemon Ginger Yerba Mate at 7:30 a.m. + Mixed Berry before lunch",
      status: "published"
    },
    {
      id: "story-jems",
      name: "Jems",
      subtitle: "A new daily rhythm",
      tag: "Daily Balance",
      location: "Makati, PH",
      image: "assets/jems.jpg",
      quote: "What kept me consistent wasn’t willpower — it was how simple the two steps are. Two sachets in my work bag and I never feel overwhelmed.",
      routine: "Cold Yerba Mate on the commute + Fiber Matrix before lunch",
      status: "published"
    },
    {
      id: "story-ara",
      name: "Ara",
      subtitle: "Small changes, her way",
      tag: "Light & Steady",
      location: "BGC, PH",
      image: "assets/ara.jpg",
      quote: "I stopped chasing strict plans I couldn’t keep past Friday. The pre-meal pause genuinely changed how I feel after busy weekday lunches.",
      routine: "Hot Yerba Mate + Classic Fiber Matrix before main meals",
      status: "published"
    },
    {
      id: "story-kristin",
      name: "Kristin",
      subtitle: "Finding her own pace",
      tag: "Active Days",
      location: "Alabang, PH",
      image: "assets/kristin.jpg",
      quote: "Between tennis mornings and work calls, Mixed Berry became my favourite reset. Light, refreshing, and effortless to keep in my gym tote.",
      routine: "Pre-match Yerba Mate + Mixed Berry Fiber Matrix at midday",
      status: "published"
    }
  ];

  const SEED_ORDERS = [
    {
      id: "SS-261104",
      customerName: "Clarisse Mendoza",
      email: "clarisse.m@example.com",
      country: "Philippines",
      bundle: "30-Day Feel Great Duo",
      flavor: "Mixed Berry",
      quantity: 1,
      currency: "₱",
      total: 9490,
      notes: "Weekday afternoon delivery preferred.",
      status: "confirmed",
      createdAt: "2026-11-24T09:15:00.000Z"
    },
    {
      id: "SS-261109",
      customerName: "Rina Tan",
      email: "rina.tan@example.com",
      country: "Singapore",
      bundle: "60-Day Feel Great Duo (2 Sets)",
      flavor: "Mixed Berry",
      quantity: 1,
      currency: "S$",
      total: 414,
      notes: "Gift note: Enjoy your new morning ritual!",
      status: "pending",
      createdAt: "2026-11-25T13:40:00.000Z"
    }
  ];

  const SEED_SUBSCRIBERS = [
    { id: "sub-1", email: "bianca.reyes@example.com", source: "Homepage newsletter", joinedAt: "2026-11-20T06:22:00.000Z" },
    { id: "sub-2", email: "patricia.go@example.com", source: "Blogs reader", joinedAt: "2026-11-23T11:05:00.000Z" }
  ];

  function safeParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch {
      return fallback;
    }
  }

  function clone(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function read(key, fallbackFn) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallbackFn();
      return safeParse(raw, fallbackFn());
    } catch {
      return fallbackFn();
    }
  }

  function write(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch {
      return false;
    }
  }

  const Store = {
    KEYS,
    COUNTRIES,
    ASSETS,

    getSettings() {
      return Object.assign({}, clone(DEFAULT_SETTINGS), read(KEYS.settings, () => ({})));
    },

    saveSettings(patch) {
      const next = Object.assign({}, this.getSettings(), patch);
      write(KEYS.settings, next);
      return next;
    },

    getCountry() {
      const saved = read(KEYS.country, () => "Philippines");
      return COUNTRIES[saved] ? saved : "Philippines";
    },

    setCountry(name) {
      const valid = COUNTRIES[name] ? name : "Philippines";
      write(KEYS.country, valid);
      return valid;
    },

    getPricingFor(countryName) {
      const cfg = this.getSettings();
      const name = COUNTRIES[countryName] ? countryName : this.getCountry();
      const base = clone(COUNTRIES[name]);
      if (name === "Philippines") {
        base.oldPrice = Number(cfg.phOldPrice) || 11870;
        base.price = Number(cfg.phPrice) || 9490;
      }
      base.country = name;
      base.discountLabel = cfg.discountLabel || "20% off";
      return base;
    },

    formatMoney(symbol, amount) {
      return `${symbol}${Number(amount || 0).toLocaleString("en-US")}`;
    },

    getAllArticles() {
      return read(KEYS.articles, () => clone(SEED_BLOGS));
    },

    getPublishedArticles() {
      return this.getAllArticles().filter((a) => a.status !== "draft");
    },

    getArticleBySlug(slug, includeDrafts = false) {
      const list = includeDrafts ? this.getAllArticles() : this.getPublishedArticles();
      return list.find((a) => a.slug === slug) || null;
    },

    upsertArticle(item, originalSlug) {
      const list = this.getAllArticles();
      const slug = this.slugify(item.slug || item.title);
      const record = {
        slug,
        number: item.number || String(list.length + 1).padStart(2, "0"),
        title: (item.title || "").trim(),
        summary: (item.summary || "").trim(),
        category: (item.category || "Daily Rhythm").trim(),
        minutes: Math.max(1, Number(item.minutes) || 4),
        date: item.date || new Date().toISOString().slice(0, 10),
        image: (item.image || "assets/studio-morning-mate.jpg").trim(),
        status: item.status === "draft" ? "draft" : "published",
        body: (item.body || "").trim()
      };
      const idx = list.findIndex((a) => a.slug === (originalSlug || slug));
      if (idx >= 0) {
        record.number = list[idx].number;
        list[idx] = record;
      } else {
        let u = record.slug;
        let n = 2;
        while (list.some((a) => a.slug === u)) u = `${record.slug}-${n++}`;
        record.slug = u;
        list.unshift(record);
        list.forEach((a, i) => {
          a.number = String(i + 1).padStart(2, "0");
        });
      }
      write(KEYS.articles, list);
      return record;
    },

    deleteArticle(slug) {
      const list = this.getAllArticles();
      const idx = list.findIndex((a) => a.slug === slug);
      if (idx < 0) return null;
      const [removed] = list.splice(idx, 1);
      write(KEYS.articles, list);
      return { removed, index: idx };
    },

    restoreArticle(removed, index) {
      if (!removed) return;
      const list = this.getAllArticles();
      list.splice(Math.min(Math.max(0, index || 0), list.length), 0, removed);
      write(KEYS.articles, list);
    },

    getAllStories() {
      return read(KEYS.stories, () => clone(SEED_STORIES));
    },

    getPublishedStories() {
      return this.getAllStories().filter((s) => s.status === "published");
    },

    upsertStory(item) {
      const list = this.getAllStories();
      const record = {
        id: item.id || "story-" + Date.now(),
        name: (item.name || "").trim(),
        subtitle: (item.subtitle || "Community story").trim(),
        tag: (item.tag || "Daily Balance").trim(),
        location: (item.location || "Philippines").trim(),
        image: (item.image || "assets/cristalle-story.jpg").trim(),
        quote: (item.quote || "").trim(),
        routine: (item.routine || "Morning Yerba Mate + Pre-meal Fiber Matrix").trim(),
        status: item.status || "published"
      };
      const idx = list.findIndex((s) => s.id === record.id);
      if (idx >= 0) list[idx] = record;
      else list.unshift(record);
      write(KEYS.stories, list);
      return record;
    },

    deleteStory(id) {
      const list = this.getAllStories();
      const idx = list.findIndex((s) => s.id === id);
      if (idx < 0) return null;
      const [removed] = list.splice(idx, 1);
      write(KEYS.stories, list);
      return { removed, index: idx };
    },

    restoreStory(removed, index) {
      if (!removed) return;
      const list = this.getAllStories();
      list.splice(Math.min(Math.max(0, index || 0), list.length), 0, removed);
      write(KEYS.stories, list);
    },

    getOrders() {
      return read(KEYS.orders, () => clone(SEED_ORDERS));
    },

    addOrder(payload) {
      const list = this.getOrders();
      const order = {
        id: "SS-" + String(Date.now()).slice(-6),
        customerName: (payload.customerName || "").trim(),
        email: (payload.email || "").trim(),
        country: payload.country || this.getCountry(),
        bundle: payload.bundle || "30-Day Feel Great Duo",
        flavor: payload.flavor || "Mixed Berry",
        quantity: Math.max(1, Number(payload.quantity) || 1),
        currency: payload.currency || "₱",
        total: Number(payload.total) || 9490,
        notes: (payload.notes || "").trim(),
        status: "pending",
        createdAt: new Date().toISOString()
      };
      list.unshift(order);
      write(KEYS.orders, list);
      return order;
    },

    updateOrderStatus(id, status) {
      const list = this.getOrders();
      const found = list.find((o) => o.id === id);
      if (found) {
        found.status = status;
        write(KEYS.orders, list);
      }
      return found;
    },

    deleteOrder(id) {
      const list = this.getOrders();
      const idx = list.findIndex((o) => o.id === id);
      if (idx < 0) return null;
      const [removed] = list.splice(idx, 1);
      write(KEYS.orders, list);
      return { removed, index: idx };
    },

    restoreOrder(removed, index) {
      if (!removed) return;
      const list = this.getOrders();
      list.splice(Math.min(Math.max(0, index || 0), list.length), 0, removed);
      write(KEYS.orders, list);
    },

    getSubscribers() {
      return read(KEYS.subscribers, () => clone(SEED_SUBSCRIBERS));
    },

    addSubscriber(email, source = "Homepage") {
      const clean = String(email || "").trim().toLowerCase();
      if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
        return { ok: false, error: "Please enter a valid email address." };
      }
      const list = this.getSubscribers();
      if (list.some((s) => s.email === clean)) {
        return { ok: true, duplicate: true, message: "You’re already subscribed to Sexy Solutions." };
      }
      const entry = { id: "sub-" + Date.now(), email: clean, source, joinedAt: new Date().toISOString() };
      list.unshift(entry);
      write(KEYS.subscribers, list);
      return { ok: true, duplicate: false, entry };
    },

    deleteSubscriber(id) {
      const list = this.getSubscribers();
      const idx = list.findIndex((s) => s.id === id);
      if (idx < 0) return null;
      const [removed] = list.splice(idx, 1);
      write(KEYS.subscribers, list);
      return { removed, index: idx };
    },

    restoreSubscriber(removed, index) {
      if (!removed) return;
      const list = this.getSubscribers();
      list.splice(Math.min(Math.max(0, index || 0), list.length), 0, removed);
      write(KEYS.subscribers, list);
    },

    exportBackup() {
      return {
        exportedAt: new Date().toISOString(),
        version: 4,
        settings: this.getSettings(),
        articles: this.getAllArticles(),
        stories: this.getAllStories(),
        orders: this.getOrders(),
        subscribers: this.getSubscribers()
      };
    },

    importBackup(data) {
      if (!data || !Array.isArray(data.articles)) {
        throw new Error("Invalid backup file (missing articles array).");
      }
      if (data.settings) this.saveSettings(data.settings);
      write(KEYS.articles, data.articles);
      if (Array.isArray(data.stories)) write(KEYS.stories, data.stories);
      if (Array.isArray(data.orders)) write(KEYS.orders, data.orders);
      if (Array.isArray(data.subscribers)) write(KEYS.subscribers, data.subscribers);
    },

    resetAll() {
      Object.values(KEYS).forEach((k) => {
        if (k !== KEYS.adminAuth) localStorage.removeItem(k);
      });
    },

    slugify(str) {
      return (
        String(str || "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")
          .slice(0, 60) || "blog-" + Date.now().toString().slice(-4)
      );
    },

    escapeHtml(str) {
      return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    },

    fmtDate(iso) {
      if (!iso) return "";
      const d = new Date(iso.length === 10 ? iso + "T12:00:00" : iso);
      if (Number.isNaN(d.getTime())) return iso;
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    }
  };

  window.SexySolutionsStore = Store;
})();
