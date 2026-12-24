/* Sexy Solutions - Admin Studio Controller */
(function () {
  const S = window.SexySolutionsStore;
  const PASS = "sexysolutions";

  const state = {
    view: "overview",
    editingArticleSlug: null,
    orderFilter: "all"
  };

  function toast(msg, opts) {
    if (window.SexySolutionsUI && window.SexySolutionsUI.showToast) {
      window.SexySolutionsUI.showToast(msg, opts);
    }
  }

  function downloadFile(name, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const gate = document.getElementById("admin-gate");
    const shell = document.getElementById("admin-shell");
    const root = document.getElementById("admin-root");
    const titleEl = document.getElementById("admin-title");
    const subEl = document.getElementById("admin-sub");

    function updateBadges() {
      const pendingOrders = S.getOrders().filter((o) => o.status === "pending").length;
      const articles = S.getAllArticles().length;
      const stories = S.getAllStories().length;

      const bOrders = document.getElementById("badge-orders");
      const bArt = document.getElementById("badge-articles");
      const bStories = document.getElementById("badge-stories");
      if (bOrders) {
        bOrders.textContent = String(pendingOrders);
        bOrders.hidden = pendingOrders === 0;
      }
      if (bArt) bArt.textContent = String(articles);
      if (bStories) bStories.textContent = String(stories);

      document.querySelectorAll("#admin-nav [data-view]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.view === state.view || (state.view === "editor" && btn.dataset.view === "journal"));
      });
    }

    function setView(view, opts = {}) {
      state.view = view;
      if (view === "editor") state.editingArticleSlug = opts.slug || null;
      render();
    }

    /* ------------------------------------------------------------------------
     * 1. OVERVIEW
     * ------------------------------------------------------------------------ */
    function renderOverview() {
      titleEl.textContent = "Studio overview";
      subEl.textContent = "Live summary across orders, blogs, stories, and subscribers.";

      const orders = S.getOrders();
      const pending = orders.filter((o) => o.status === "pending").length;
      const articles = S.getAllArticles();
      const stories = S.getAllStories();
      const pendingStories = stories.filter((s) => s.status !== "published").length;
      const subs = S.getSubscribers();

      root.innerHTML = `
        <div class="admin-strip">
          <div class="admin-tile">
            <div class="admin-tile-label">Orders (${pending} pending)</div>
            <div class="admin-tile-val">${orders.length}</div>
          </div>
          <div class="admin-tile">
            <div class="admin-tile-label">Blog posts</div>
            <div class="admin-tile-val">${articles.length}</div>
          </div>
          <div class="admin-tile">
            <div class="admin-tile-label">Stories (${pendingStories} pending)</div>
            <div class="admin-tile-val">${stories.length}</div>
          </div>
          <div class="admin-tile">
            <div class="admin-tile-label">Subscribers</div>
            <div class="admin-tile-val">${subs.length}</div>
          </div>
        </div>

        <section class="admin-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:14px; flex-wrap:wrap;">
            <h2 style="margin:0;">Recent orders</h2>
            <button class="button button-subtle" type="button" id="go-orders">Manage all orders</button>
          </div>
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Customer</th>
                  <th>Bundle &amp; Flavour</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${
                  orders.length
                    ? orders
                        .slice(0, 5)
                        .map(
                          (o) => `<tr>
                            <td class="tabular"><strong>${S.escapeHtml(o.id)}</strong></td>
                            <td>
                              <div>${S.escapeHtml(o.customerName)}</div>
                              <div style="font-size:12.5px; color:var(--ink-muted);">${S.escapeHtml(o.country)}</div>
                            </td>
                            <td>${S.escapeHtml(o.bundle)} · ${S.escapeHtml(o.flavor)} (×${o.quantity})</td>
                            <td class="tabular"><strong>${S.formatMoney(o.currency, o.total)}</strong></td>
                            <td><span class="pill-tag ${o.status === "pending" ? "solid" : ""}">${S.escapeHtml(
                            o.status
                          )}</span></td>
                          </tr>`
                        )
                        .join("")
                    : `<tr><td colspan="5" style="text-align:center; color:var(--ink-muted); padding:24px;">No orders yet.</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </section>
      `;

      document.getElementById("go-orders").addEventListener("click", () => setView("orders"));
    }

    /* ------------------------------------------------------------------------
     * 2. ORDERS
     * ------------------------------------------------------------------------ */
    function renderOrders() {
      titleEl.textContent = "Orders & reservations";
      subEl.textContent = "Orders redirect directly to ufeelgreat.com/c/cristallebelo. Manage archived or manual records here.";

      const all = S.getOrders();
      const list = state.orderFilter === "all" ? all : all.filter((o) => o.status === state.orderFilter);

      root.innerHTML = `
        <section class="admin-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:16px; flex-wrap:wrap;">
            <div class="flavor-switcher" style="margin:0;">
              ${["all", "pending", "confirmed", "shipped"]
                .map(
                  (f) => `<button class="flavor-btn" type="button" data-of="${f}" aria-pressed="${
                    state.orderFilter === f
                  }">${f.charAt(0).toUpperCase() + f.slice(1)}</button>`
                )
                .join("")}
            </div>
            <button class="button button-subtle" type="button" id="orders-csv">Export CSV</button>
          </div>

          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Ref &amp; Date</th>
                  <th>Customer</th>
                  <th>Selection</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${
                  list.length
                    ? list
                        .map(
                          (o) => `<tr>
                            <td class="tabular">
                              <strong>${S.escapeHtml(o.id)}</strong>
                              <div style="font-size:12px; color:var(--ink-muted);">${S.fmtDate(o.createdAt)}</div>
                            </td>
                            <td>
                              <div>${S.escapeHtml(o.customerName)}</div>
                              <div style="font-size:12.5px; color:var(--ink-muted);">${S.escapeHtml(o.email)} · ${S.escapeHtml(
                            o.country
                          )}</div>
                            </td>
                            <td>
                              <div>${S.escapeHtml(o.bundle)}</div>
                              <div style="font-size:12.5px; color:var(--ink-muted);">${S.escapeHtml(o.flavor)} × ${
                            o.quantity
                          }${o.notes ? " - " + S.escapeHtml(o.notes) : ""}</div>
                            </td>
                            <td class="tabular"><strong>${S.formatMoney(o.currency, o.total)}</strong></td>
                            <td>
                              <select class="field-select" data-order-status="${S.escapeHtml(o.id)}" style="min-height:36px; padding:4px 10px; font-size:13.5px;">
                                <option value="pending" ${o.status === "pending" ? "selected" : ""}>Pending</option>
                                <option value="confirmed" ${o.status === "confirmed" ? "selected" : ""}>Confirmed</option>
                                <option value="shipped" ${o.status === "shipped" ? "selected" : ""}>Shipped</option>
                              </select>
                            </td>
                            <td>
                              <button class="button button-danger" type="button" data-order-del="${S.escapeHtml(o.id)}">Delete</button>
                            </td>
                          </tr>`
                        )
                        .join("")
                    : `<tr><td colspan="6" style="text-align:center; color:var(--ink-muted); padding:28px;">No orders in this filter.</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </section>
      `;

      root.querySelectorAll("[data-of]").forEach((b) =>
        b.addEventListener("click", () => {
          state.orderFilter = b.dataset.of;
          renderOrders();
        })
      );

      root.querySelectorAll("[data-order-status]").forEach((sel) =>
        sel.addEventListener("change", () => {
          S.updateOrderStatus(sel.dataset.orderStatus, sel.value);
          updateBadges();
          toast(`Order ${sel.dataset.orderStatus} marked ${sel.value}.`);
        })
      );

      root.querySelectorAll("[data-order-del]").forEach((btn) =>
        btn.addEventListener("click", () => {
          const res = S.deleteOrder(btn.dataset.orderDel);
          if (!res) return;
          render();
          toast(`Deleted order ${res.removed.id}.`, {
            onUndo: () => {
              S.restoreOrder(res.removed, res.index);
              render();
            }
          });
        })
      );

      document.getElementById("orders-csv").addEventListener("click", () => {
        const rows = [
          ["id", "date", "customer", "email", "country", "bundle", "flavor", "qty", "total", "status"],
          ...S.getOrders().map((o) => [o.id, o.createdAt, o.customerName, o.email, o.country, o.bundle, o.flavor, o.quantity, o.total, o.status])
        ];
        const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
        downloadFile("sexy-solutions-orders.csv", csv, "text/csv");
        toast("Orders CSV downloaded.");
      });
    }

    /* ------------------------------------------------------------------------
     * 3. JOURNAL CMS + LIVE EDITOR
     * ------------------------------------------------------------------------ */
    function renderJournalList() {
      titleEl.textContent = "Blogs CMS";
      subEl.textContent = "Create, publish, draft, or edit blog posts shown on the homepage and blogs.html.";
      const articles = S.getAllArticles();

      root.innerHTML = `
        <section class="admin-panel">
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Essay</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Read</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                ${articles
                  .map(
                    (a) => `<tr>
                      <td>
                        <div style="display:flex; align-items:center; gap:12px;">
                          <img src="${S.escapeHtml(a.image)}" alt="" style="width:52px; height:38px; object-fit:cover; border-radius:6px;">
                          <div>
                            <strong>${S.escapeHtml(a.title)}</strong>
                            <div style="font-size:12.5px; color:var(--ink-muted);">/${S.escapeHtml(a.slug)} · ${S.fmtDate(
                      a.date
                    )}</div>
                          </div>
                        </div>
                      </td>
                      <td><span class="pill-tag">${S.escapeHtml(a.category)}</span></td>
                      <td><span class="pill-tag ${a.status === "draft" ? "muted" : "solid"}">${S.escapeHtml(a.status)}</span></td>
                      <td class="tabular">${a.minutes}m</td>
                      <td>
                        <div style="display:flex; gap:6px; flex-wrap:wrap;">
                          <button class="button button-subtle" type="button" data-edit-art="${S.escapeHtml(a.slug)}">Edit</button>
                          <a class="button button-subtle" href="blogs.html?slug=${encodeURIComponent(a.slug)}${
                      a.status === "draft" ? "&preview=1" : ""
                    }" target="_blank" rel="noopener">Preview</a>
                          <button class="button button-danger" type="button" data-del-art="${S.escapeHtml(a.slug)}">Delete</button>
                        </div>
                      </td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>
      `;

      root.querySelectorAll("[data-edit-art]").forEach((b) =>
        b.addEventListener("click", () => setView("editor", { slug: b.dataset.editArt }))
      );

      root.querySelectorAll("[data-del-art]").forEach((b) =>
        b.addEventListener("click", () => {
          const res = S.deleteArticle(b.dataset.delArt);
          if (!res) return;
          render();
          toast(`Deleted “${res.removed.title}”.`, {
            onUndo: () => {
              S.restoreArticle(res.removed, res.index);
              render();
            }
          });
        })
      );
    }

    function renderArticleEditor() {
      const existing = state.editingArticleSlug ? S.getArticleBySlug(state.editingArticleSlug, true) : null;
      const item = existing || {
        slug: "",
        title: "",
        summary: "",
        category: "Morning Ritual",
        minutes: 4,
        date: new Date().toISOString().slice(0, 10),
        image: "assets/morning-mix.jpg",
        status: "published",
        body: `<p>Write a warm, grounded opening paragraph about the daily habit.</p>\n<h2>How to make it effortless</h2>\n<ul>\n<li>Keep it paired with an anchor you already do every day.</li>\n<li>Enjoy without rushing.</li>\n</ul>\n<blockquote>It’s not about doing more. It’s about feeling better.</blockquote>`
      };

      titleEl.textContent = existing ? "Edit blog post" : "New blog post";
      subEl.textContent = existing ? `Editing /${existing.slug}` : "Changes appear immediately on the live site.";

      root.innerHTML = `
        <div class="admin-split">
          <form class="admin-panel form-stack" id="art-form" style="margin:0;">
            <div class="field-group">
              <label for="ed-title">Title</label>
              <input class="field-input" id="ed-title" type="text" value="${S.escapeHtml(item.title)}" required />
            </div>
            <div class="two-col">
              <div class="field-group">
                <label for="ed-slug">URL slug</label>
                <input class="field-input" id="ed-slug" type="text" value="${S.escapeHtml(item.slug)}" />
              </div>
              <div class="field-group">
                <label for="ed-cat">Category</label>
                <input class="field-input" id="ed-cat" type="text" value="${S.escapeHtml(item.category)}" />
              </div>
            </div>
            <div class="two-col">
              <div class="field-group">
                <label for="ed-min">Read time (min)</label>
                <input class="field-input tabular" id="ed-min" type="number" min="1" max="20" value="${item.minutes}" />
              </div>
              <div class="field-group">
                <label for="ed-status">Status</label>
                <select class="field-select" id="ed-status">
                  <option value="published" ${item.status !== "draft" ? "selected" : ""}>Published</option>
                  <option value="draft" ${item.status === "draft" ? "selected" : ""}>Draft</option>
                </select>
              </div>
            </div>
            <div class="field-group">
              <label for="ed-img">Cover image</label>
              <input class="field-input" id="ed-img" type="text" value="${S.escapeHtml(item.image)}" />
              <div class="thumb-picker" id="art-thumbs">
                ${S.ASSETS.map(
                  (a) => `<button class="thumb-btn" type="button" data-img="${S.escapeHtml(a.path)}" aria-pressed="${
                    item.image === a.path
                  }" title="${S.escapeHtml(a.label)}"><img src="${S.escapeHtml(a.path)}" alt="${S.escapeHtml(a.label)}"></button>`
                ).join("")}
              </div>
            </div>
            <div class="field-group">
              <label for="ed-sum">One-line summary</label>
              <input class="field-input" id="ed-sum" type="text" value="${S.escapeHtml(item.summary)}" required />
            </div>
            <div class="field-group">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                <label for="ed-body">Body (HTML)</label>
                <div style="display:flex; gap:6px;">
                  <button class="button button-subtle" type="button" data-ins="<h2>Heading</h2>\n<p></p>">+ Heading</button>
                  <button class="button button-subtle" type="button" data-ins="<blockquote>Pull quote.</blockquote>">+ Quote</button>
                </div>
              </div>
              <textarea class="field-textarea" id="ed-body" style="min-height:200px; font-family:ui-monospace,Consolas,monospace; font-size:13.5px;" required>${S.escapeHtml(
                item.body
              )}</textarea>
            </div>
            <div style="display:flex; gap:10px;">
              <button class="button button-dark sm" type="submit">Save essay</button>
              <button class="button button-outline sm" type="button" id="ed-cancel">Cancel</button>
            </div>
          </form>

          <aside class="admin-panel" style="position:sticky; top:24px; margin:0;">
            <span class="pill-tag" style="margin-bottom:12px;">Live preview</span>
            <div class="article-reader" id="art-preview"></div>
          </aside>
        </div>
      `;

      const form = document.getElementById("art-form");
      const titleIn = document.getElementById("ed-title");
      const slugIn = document.getElementById("ed-slug");
      const imgIn = document.getElementById("ed-img");
      const bodyIn = document.getElementById("ed-body");
      let slugManual = Boolean(existing);

      slugIn.addEventListener("input", () => (slugManual = true));
      titleIn.addEventListener("input", () => {
        if (!slugManual) slugIn.value = S.slugify(titleIn.value);
        paintPreview();
      });

      function paintPreview() {
        document.getElementById("art-preview").innerHTML = `
          <h1 style="font-size:32px; margin-top:4px;">${S.escapeHtml(titleIn.value || "Untitled journal note")}</h1>
          <img class="article-hero-img" src="${S.escapeHtml(imgIn.value || "assets/morning-mix.jpg")}" alt="" style="margin:14px 0 18px;">
          ${bodyIn.value}
        `;
      }

      form.addEventListener("input", paintPreview);
      document.getElementById("art-thumbs").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-img]");
        if (!btn) return;
        imgIn.value = btn.dataset.img;
        document.querySelectorAll("#art-thumbs [data-img]").forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn))
        );
        paintPreview();
      });

      form.querySelectorAll("[data-ins]").forEach((b) =>
        b.addEventListener("click", () => {
          bodyIn.value += "\n" + b.dataset.ins;
          paintPreview();
        })
      );

      document.getElementById("ed-cancel").addEventListener("click", () => setView("journal"));
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        S.upsertArticle(
          {
            slug: slugIn.value || S.slugify(titleIn.value),
            title: titleIn.value,
            summary: document.getElementById("ed-sum").value,
            category: document.getElementById("ed-cat").value,
            minutes: Number(document.getElementById("ed-min").value) || 4,
            status: document.getElementById("ed-status").value,
            image: imgIn.value,
            body: bodyIn.value
          },
          existing ? existing.slug : null
        );
        toast("Blog post saved.");
        setView("journal");
      });

      paintPreview();
    }

    /* ------------------------------------------------------------------------
     * 4. COMMUNITY STORIES MANAGER
     * ------------------------------------------------------------------------ */
    function renderStories() {
      titleEl.textContent = "Community stories";
      subEl.textContent = "Approve stories submitted on stories.html or add new testimonials.";
      const list = S.getAllStories();

      root.innerHTML = `
        <div class="admin-split">
          <section class="admin-panel" style="margin:0;">
            <h2>All stories (${list.length})</h2>
            <div class="form-stack">
              ${list
                .map(
                  (st) => `<div style="border:1px solid var(--line); border-radius:12px; padding:16px; background:var(--paper);">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:8px;">
                      <div>
                        <strong>${S.escapeHtml(st.name)}</strong>
                        <span style="font-size:13px; color:var(--ink-muted);"> · ${S.escapeHtml(st.location)} · ${S.escapeHtml(
                    st.tag
                  )}</span>
                      </div>
                      <span class="pill-tag ${st.status === "published" ? "" : "solid"}">${S.escapeHtml(st.status)}</span>
                    </div>
                    <p style="margin:0 0 10px; font-style:italic; font-family:var(--serif); font-size:17px;">“${S.escapeHtml(
                      st.quote
                    )}”</p>
                    <div style="display:flex; gap:8px; flex-wrap:wrap;">
                      <button class="button button-subtle" type="button" data-st-toggle="${S.escapeHtml(st.id)}">${
                    st.status === "published" ? "Hide" : "Approve & Publish"
                  }</button>
                      <button class="button button-danger" type="button" data-st-del="${S.escapeHtml(st.id)}">Delete</button>
                    </div>
                  </div>`
                )
                .join("")}
            </div>
          </section>

          <form class="admin-panel form-stack" id="add-story-form" style="margin:0;">
            <h2 style="margin:0;">Add community story</h2>
            <div class="two-col">
              <div class="field-group"><label for="ns-name">Name</label><input class="field-input" id="ns-name" required /></div>
              <div class="field-group"><label for="ns-loc">Location</label><input class="field-input" id="ns-loc" value="Manila, PH" /></div>
            </div>
            <div class="two-col">
              <div class="field-group"><label for="ns-sub">Short caption</label><input class="field-input" id="ns-sub" placeholder="A calmer morning routine" /></div>
              <div class="field-group"><label for="ns-tag">Tag</label><input class="field-input" id="ns-tag" value="Daily Balance" /></div>
            </div>
            <div class="field-group"><label for="ns-routine">Routine</label><input class="field-input" id="ns-routine" placeholder="Warm Yerba Mate + Mixed Berry before lunch" /></div>
            <div class="field-group"><label for="ns-quote">Quote</label><textarea class="field-textarea" id="ns-quote" required></textarea></div>
            <div><button class="button button-dark sm" type="submit">Publish story</button></div>
          </form>
        </div>
      `;

      root.querySelectorAll("[data-st-toggle]").forEach((b) =>
        b.addEventListener("click", () => {
          const item = S.getAllStories().find((s) => s.id === b.dataset.stToggle);
          if (!item) return;
          item.status = item.status === "published" ? "pending" : "published";
          S.upsertStory(item);
          toast(item.status === "published" ? "Story published live." : "Story hidden.");
          render();
        })
      );

      root.querySelectorAll("[data-st-del]").forEach((b) =>
        b.addEventListener("click", () => {
          const res = S.deleteStory(b.dataset.stDel);
          if (!res) return;
          render();
          toast(`Deleted ${res.removed.name}’s story.`, {
            onUndo: () => {
              S.restoreStory(res.removed, res.index);
              render();
            }
          });
        })
      );

      document.getElementById("add-story-form").addEventListener("submit", (e) => {
        e.preventDefault();
        S.upsertStory({
          name: document.getElementById("ns-name").value,
          location: document.getElementById("ns-loc").value,
          subtitle: document.getElementById("ns-sub").value || "Community story",
          tag: document.getElementById("ns-tag").value,
          routine: document.getElementById("ns-routine").value,
          quote: document.getElementById("ns-quote").value,
          image: "assets/community.jpg",
          status: "published"
        });
        toast("New story published.");
        render();
      });
    }

    /* ------------------------------------------------------------------------
     * 5. OFFER, SITE SETTINGS, SUBSCRIBERS & BACKUP
     * ------------------------------------------------------------------------ */
    function renderSettings() {
      titleEl.textContent = "Offer, settings & backup";
      subEl.textContent = "Edit live hero copy, PH offer pricing, announcement ribbon, and subscribers.";
      const cfg = S.getSettings();
      const subs = S.getSubscribers();

      root.innerHTML = `
        <div class="admin-split">
          <form class="admin-panel form-stack" id="cfg-form" style="margin:0;">
            <h2 style="margin:0;">Hero, Offer &amp; Pricing</h2>
            <div class="two-col">
              <div class="field-group"><label for="c-h1">Hero top word</label><input class="field-input" id="c-h1" value="${S.escapeHtml(cfg.heroLineTop)}" /></div>
              <div class="field-group"><label for="c-h2">Hero italic word</label><input class="field-input" id="c-h2" value="${S.escapeHtml(cfg.heroLineBottom)}" /></div>
            </div>
            <div class="two-col">
              <div class="field-group"><label for="c-tag">Hero tagline</label><input class="field-input" id="c-tag" value="${S.escapeHtml(cfg.heroTagline)}" /></div>
              <div class="field-group"><label for="c-emp">Hero italic emphasis</label><input class="field-input" id="c-emp" value="${S.escapeHtml(cfg.heroEmphasis)}" /></div>
            </div>
            <div class="two-col">
              <div class="field-group"><label for="c-old">PH regular price (₱)</label><input class="field-input tabular" id="c-old" type="number" value="${cfg.phOldPrice}" /></div>
              <div class="field-group"><label for="c-now">PH promo price (₱)</label><input class="field-input tabular" id="c-now" type="number" value="${cfg.phPrice}" /></div>
            </div>
            <div class="field-group"><label for="c-disc">Discount pill label</label><input class="field-input" id="c-disc" value="${S.escapeHtml(cfg.discountLabel)}" /></div>
            <div class="field-group"><label for="c-sum">Offer summary</label><textarea class="field-textarea" id="c-sum" style="min-height:76px;">${S.escapeHtml(cfg.offerSummary)}</textarea></div>
            <label style="display:inline-flex; align-items:center; gap:8px; cursor:pointer; font-size:14.5px;">
              <input type="checkbox" id="c-ann-on" ${cfg.announcementEnabled ? "checked" : ""} />
              <span>Show top announcement ribbon across public site</span>
            </label>
            <div class="field-group"><label for="c-ann-txt">Announcement ribbon text</label><input class="field-input" id="c-ann-txt" value="${S.escapeHtml(cfg.announcementText)}" /></div>
            <div><button class="button button-dark sm" type="submit">Save site settings</button></div>
          </form>

          <div class="form-stack">
            <section class="admin-panel" style="margin:0;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                <h2 style="margin:0;">Subscribers (${subs.length})</h2>
                <button class="button button-subtle" type="button" id="subs-csv">Export CSV</button>
              </div>
              <table class="admin-table">
                <thead><tr><th>Email</th><th>Source</th><th>Action</th></tr></thead>
                <tbody>
                  ${
                    subs.length
                      ? subs
                          .map(
                            (s) => `<tr>
                              <td>${S.escapeHtml(s.email)}</td>
                              <td style="font-size:13px; color:var(--ink-muted);">${S.escapeHtml(s.source)}</td>
                              <td><button class="button button-danger" type="button" data-sub-del="${S.escapeHtml(s.id)}">Remove</button></td>
                            </tr>`
                          )
                          .join("")
                      : `<tr><td colspan="3" style="color:var(--ink-muted);">No subscribers yet.</td></tr>`
                  }
                </tbody>
              </table>
            </section>

            <section class="admin-panel form-stack" style="margin:0;">
              <h2 style="margin:0;">Backup &amp; restore</h2>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button class="button button-subtle" type="button" id="bk-export">Download JSON</button>
                <label class="button button-subtle" style="cursor:pointer;">
                  Import JSON
                  <input type="file" id="bk-import" accept="application/json" hidden />
                </label>
                <button class="button button-danger" type="button" id="bk-reset">Reset defaults</button>
              </div>
            </section>
          </div>
        </div>
      `;

      document.getElementById("cfg-form").addEventListener("submit", (e) => {
        e.preventDefault();
        sessionStorage.removeItem("ss_ann_closed");
        S.saveSettings({
          heroLineTop: document.getElementById("c-h1").value.trim(),
          heroLineBottom: document.getElementById("c-h2").value.trim(),
          heroTagline: document.getElementById("c-tag").value.trim(),
          heroEmphasis: document.getElementById("c-emp").value.trim(),
          phOldPrice: Number(document.getElementById("c-old").value) || 11870,
          phPrice: Number(document.getElementById("c-now").value) || 9490,
          discountLabel: document.getElementById("c-disc").value.trim(),
          offerSummary: document.getElementById("c-sum").value.trim(),
          announcementEnabled: document.getElementById("c-ann-on").checked,
          announcementText: document.getElementById("c-ann-txt").value.trim()
        });
        toast("Site settings updated live.");
      });

      root.querySelectorAll("[data-sub-del]").forEach((b) =>
        b.addEventListener("click", () => {
          const res = S.deleteSubscriber(b.dataset.subDel);
          if (!res) return;
          render();
          toast("Subscriber removed.", {
            onUndo: () => {
              S.restoreSubscriber(res.removed, res.index);
              render();
            }
          });
        })
      );

      document.getElementById("subs-csv").addEventListener("click", () => {
        const rows = [["email", "source", "joinedAt"], ...S.getSubscribers().map((s) => [s.email, s.source, s.joinedAt])];
        const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
        downloadFile("sexy-solutions-subscribers.csv", csv, "text/csv");
        toast("Subscribers CSV downloaded.");
      });

      document.getElementById("bk-export").addEventListener("click", () => {
        downloadFile(`sexy-solutions-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(S.exportBackup(), null, 2), "application/json");
        toast("Backup JSON downloaded.");
      });

      document.getElementById("bk-import").addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            S.importBackup(JSON.parse(String(reader.result)));
            toast("Backup restored.");
            render();
          } catch (err) {
            toast("Import failed: " + err.message);
          }
        };
        reader.readAsText(file);
      });

      document.getElementById("bk-reset").addEventListener("click", () => {
        if (!confirm("Reset all orders, stories, journal notes, and settings to defaults?")) return;
        S.resetAll();
        toast("Defaults restored.");
        render();
      });
    }

    function render() {
      updateBadges();
      if (state.view === "orders") renderOrders();
      else if (state.view === "journal") renderJournalList();
      else if (state.view === "editor") renderArticleEditor();
      else if (state.view === "stories") renderStories();
      else if (state.view === "settings") renderSettings();
      else renderOverview();
    }

    function unlock() {
      sessionStorage.setItem(S.KEYS.adminAuth, "1");
      gate.hidden = true;
      shell.hidden = false;
      render();
    }

    function lock() {
      sessionStorage.removeItem(S.KEYS.adminAuth);
      shell.hidden = true;
      gate.hidden = false;
    }

    document.getElementById("gate-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("gate-pass").value.trim().toLowerCase();
      const err = document.getElementById("gate-error");
      if (val === PASS) {
        err.textContent = "";
        unlock();
      } else {
        err.textContent = "Incorrect passphrase. Enter “sexysolutions” or click Quick unlock.";
      }
    });

    document.getElementById("gate-quick").addEventListener("click", unlock);
    document.getElementById("lock-studio-btn").addEventListener("click", lock);
    document.getElementById("top-new-article").addEventListener("click", () => setView("editor"));
    document.getElementById("top-export").addEventListener("click", () => {
      downloadFile(`sexy-solutions-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(S.exportBackup(), null, 2), "application/json");
      toast("Backup JSON downloaded.");
    });

    document.getElementById("admin-nav").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-view]");
      if (!btn) return;
      setView(btn.dataset.view);
    });

    if (sessionStorage.getItem(S.KEYS.adminAuth) === "1") {
      unlock();
    }
  });
})();
