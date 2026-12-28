(function () {
  const JOURNEY_BOOKS = [
    ["Gênesis", 50, "AT"], ["Êxodo", 40, "AT"], ["Levítico", 27, "AT"], ["Números", 36, "AT"], ["Deuteronômio", 34, "AT"],
    ["Josué", 24, "AT"], ["Juízes", 21, "AT"], ["Rute", 4, "AT"], ["1 Samuel", 31, "AT"], ["2 Samuel", 24, "AT"],
    ["1 Reis", 22, "AT"], ["2 Reis", 25, "AT"], ["1 Crônicas", 29, "AT"], ["2 Crônicas", 36, "AT"], ["Esdras", 10, "AT"],
    ["Neemias", 13, "AT"], ["Ester", 10, "AT"], ["Jó", 42, "AT"], ["Salmos", 150, "AT"], ["Provérbios", 31, "AT"],
    ["Eclesiastes", 12, "AT"], ["Cantares", 8, "AT"], ["Isaías", 66, "AT"], ["Jeremias", 52, "AT"], ["Lamentações", 5, "AT"],
    ["Ezequiel", 48, "AT"], ["Daniel", 12, "AT"], ["Oséias", 14, "AT"], ["Joel", 3, "AT"], ["Amós", 9, "AT"],
    ["Obadias", 1, "AT"], ["Jonas", 4, "AT"], ["Miquéias", 7, "AT"], ["Naum", 3, "AT"], ["Habacuque", 3, "AT"],
    ["Sofonias", 3, "AT"], ["Ageu", 2, "AT"], ["Zacarias", 14, "AT"], ["Malaquias", 4, "AT"],
    ["Mateus", 28, "NT"], ["Marcos", 16, "NT"], ["Lucas", 24, "NT"], ["João", 21, "NT"], ["Atos", 28, "NT"],
    ["Romanos", 16, "NT"], ["1 Coríntios", 16, "NT"], ["2 Coríntios", 13, "NT"], ["Gálatas", 6, "NT"], ["Efésios", 6, "NT"],
    ["Filipenses", 4, "NT"], ["Colossenses", 4, "NT"], ["1 Tessalonicenses", 5, "NT"], ["2 Tessalonicenses", 3, "NT"],
    ["1 Timóteo", 6, "NT"], ["2 Timóteo", 4, "NT"], ["Tito", 3, "NT"], ["Filemom", 1, "NT"], ["Hebreus", 13, "NT"],
    ["Tiago", 5, "NT"], ["1 Pedro", 5, "NT"], ["2 Pedro", 3, "NT"], ["1 João", 5, "NT"], ["2 João", 1, "NT"],
    ["3 João", 1, "NT"], ["Judas", 1, "NT"], ["Apocalipse", 22, "NT"]
  ];

  const PLANS = {
    sequence: {
      id: "sequence",
      name: "Sequência 365",
      desc: "Do Gênesis ao Apocalipse no ritmo do seu calendário."
    },
    nt_psalms: {
      id: "nt_psalms",
      name: "Novo Testamento e Salmos",
      desc: "Foco em evangelhos, cartas apostólicas e cânticos de louvor."
    },
    essentials: {
      id: "essentials",
      name: "Fundamentos Bíblicos",
      desc: "Passagens centrais da história da redenção para constância diária."
    }
  };

  const ESSENTIALS_LIST = [
    ["Gênesis", 1], ["Gênesis", 12], ["Êxodo", 20], ["Salmos", 23], ["Salmos", 51],
    ["Isaías", 53], ["Mateus", 5], ["João", 1], ["João", 3], ["Romanos", 8],
    ["Efésios", 2], ["Filipenses", 4], ["Hebreus", 11], ["Apocalipse", 21]
  ];

  let activeFilter = "ALL"; // ALL | AT | NT | INCOMPLETE
  let activePlan = "sequence";

  function injectJourneyStyles() {
    if (document.getElementById("jornada-styles")) return;
    const style = document.createElement("style");
    style.id = "jornada-styles";
    style.textContent = `
      .j-hero {
        background: #FFFFFF;
        border: 1px solid #E5DEC9;
        border-radius: 16px;
        padding: 16px;
        margin-bottom: 12px;
      }
      .j-plan-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
        gap: 10px;
        margin: 12px 0;
      }
      .j-plan-card {
        text-align: left;
        background: #FAF8F3;
        border: 1px solid #E5DEC9;
        border-radius: 12px;
        padding: 12px;
        cursor: pointer;
      }
      .j-plan-card.active {
        border-color: #B87D14;
        background: rgba(184, 125, 20, 0.08);
      }
      .j-filters {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin: 12px 0;
      }
      .j-chip {
        border: 1px solid #E5DEC9;
        background: #FFFFFF;
        color: #665F53;
        border-radius: 999px;
        padding: 6px 12px;
        font-size: 0.85rem;
        cursor: pointer;
      }
      .j-chip.active {
        background: #B87D14;
        border-color: #B87D14;
        color: #FFFFFF;
        font-weight: 600;
      }
      .j-book-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(165px, 1fr));
        gap: 10px;
      }
      .j-book-card {
        background: #FFFFFF;
        border: 1px solid #E5DEC9;
        border-radius: 12px;
        padding: 11px 12px;
        text-align: left;
        cursor: pointer;
      }
      .j-book-card:hover {
        border-color: #B87D14;
      }
      .j-book-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 6px;
        font-size: 0.9rem;
        font-weight: 600;
      }
      .j-book-meta {
        font-size: 0.76rem;
        color: #665F53;
        margin-top: 4px;
      }
      .j-mini-bar {
        height: 5px;
        background: #F3EFE4;
        border-radius: 999px;
        overflow: hidden;
        margin-top: 8px;
      }
      .j-mini-fill {
        height: 100%;
        background: #B87D14;
      }
      .j-next-box {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
        background: #FAF8F3;
        border: 1px solid #E5DEC9;
        border-radius: 12px;
        padding: 12px 14px;
        margin-top: 10px;
      }
    `;
    document.head.appendChild(style);
  }

  function countBookRead(book, chapters, readChapters) {
    let done = 0;
    for (let c = 1; c <= chapters; c++) {
      if (readChapters[`${book}:${c}`]) done++;
    }
    return done;
  }

  function getNextUnread(state) {
    if (activePlan === "essentials") {
      for (const [book, ch] of ESSENTIALS_LIST) {
        if (!state.readChapters[`${book}:${ch}`]) return [book, ch];
      }
      return ESSENTIALS_LIST[0];
    }

    const pool = activePlan === "nt_psalms"
      ? JOURNEY_BOOKS.filter(([name, , test]) => test === "NT" || name === "Salmos")
      : JOURNEY_BOOKS;

    for (const [book, total] of pool) {
      for (let c = 1; c <= total; c++) {
        if (!state.readChapters[`${book}:${c}`]) return [book, c];
      }
    }
    return [state.book || "Gênesis", state.chapter || 1];
  }

  function getStreakDays(journal) {
    if (!Array.isArray(journal) || !journal.length) return 0;
    const dates = new Set(journal.map((item) => item.date).filter(Boolean));
    return dates.size;
  }

  window.renderJourney = function renderJourney(state, saveState, onOpenChapter) {
    const mount = document.getElementById("journeyMount");
    if (!mount) return;
    injectJourneyStyles();

    const readChapters = state.readChapters || {};
    const totalChapters = JOURNEY_BOOKS.reduce((acc, [, n]) => acc + n, 0);
    const totalRead = Object.keys(readChapters).filter((k) => readChapters[k]).length;
    const pct = ((totalRead / totalChapters) * 100).toFixed(1);
    const [nextBook, nextChapter] = getNextUnread(state);
    const studyDays = getStreakDays(state.journal);

    const baseBooks = activePlan === "nt_psalms"
      ? JOURNEY_BOOKS.filter(([name, , test]) => test === "NT" || name === "Salmos")
      : JOURNEY_BOOKS;

    const filteredBooks = baseBooks.filter(([name, total, test]) => {
      const done = countBookRead(name, total, readChapters);
      if (activeFilter === "AT") return test === "AT";
      if (activeFilter === "NT") return test === "NT";
      if (activeFilter === "INCOMPLETE") return done < total;
      return true;
    });

    mount.innerHTML = `
      <div class="j-hero">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div>
            <h3 style="margin:0;">Jornada Bíblica 365</h3>
            <small style="color:#665F53;">${totalRead} de ${totalChapters} capítulos concluídos (${pct}%) • ${studyDays} dia(s) com registro</small>
          </div>
          <span class="badge">${state.version || "ARC"}</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;"></div></div>

        <div class="j-plan-grid">
          ${Object.values(PLANS).map((plan) => `
            <button type="button" class="j-plan-card ${activePlan === plan.id ? "active" : ""}" data-plan="${plan.id}">
              <strong>${plan.name}</strong>
              <div class="j-book-meta">${plan.desc}</div>
            </button>
          `).join("")}
        </div>

        <div class="j-next-box">
          <div>
            <small style="color:#665F53;">Próxima leitura recomendada</small>
            <div><strong>${nextBook} ${nextChapter}</strong></div>
          </div>
          <button type="button" class="btn primary" id="openNextReadingBtn">Continuar leitura</button>
        </div>
      </div>

      <div class="j-filters">
        <button type="button" class="j-chip ${activeFilter === "ALL" ? "active" : ""}" data-filter="ALL">Todos</button>
        <button type="button" class="j-chip ${activeFilter === "AT" ? "active" : ""}" data-filter="AT">Antigo Testamento</button>
        <button type="button" class="j-chip ${activeFilter === "NT" ? "active" : ""}" data-filter="NT">Novo Testamento</button>
        <button type="button" class="j-chip ${activeFilter === "INCOMPLETE" ? "active" : ""}" data-filter="INCOMPLETE">Incompletos</button>
      </div>

      <div class="j-book-grid">
        ${filteredBooks.map(([name, total, test]) => {
          const done = countBookRead(name, total, readChapters);
          const barPct = Math.round((done / total) * 100);
          const nextCh = Math.min(done + 1, total);
          return `
            <button type="button" class="j-book-card" data-book="${name}" data-chapter="${done < total ? nextCh : 1}">
              <div class="j-book-top">
                <span>${name}</span>
                <span class="badge">${test}</span>
              </div>
              <div class="j-book-meta">${done}/${total} cap. (${barPct}%)</div>
              <div class="j-mini-bar"><div class="j-mini-fill" style="width:${barPct}%;"></div></div>
            </button>
          `;
        }).join("")}
      </div>
    `;

    mount.querySelectorAll("[data-plan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePlan = btn.dataset.plan;
        if (typeof saveState === "function") saveState();
        window.renderJourney(state, saveState, onOpenChapter);
      });
    });

    mount.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        window.renderJourney(state, saveState, onOpenChapter);
      });
    });

    const nextBtn = mount.getElementById ? mount.getElementById("openNextReadingBtn") : document.getElementById("openNextReadingBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (typeof onOpenChapter === "function") onOpenChapter(nextBook, nextChapter);
      });
    }

    mount.querySelectorAll(".j-book-card").forEach((card) => {
      card.addEventListener("click", () => {
        const book = card.dataset.book;
        const chapter = Number(card.dataset.chapter) || 1;
        if (typeof onOpenChapter === "function") onOpenChapter(book, chapter);
      });
    });
  };
})();