(() => {
  const COLORS = {
    light: "#23844f",
    socket: "#2672b8",
    appliance: "#d88925",
    data: "#8757c6",
    switch: "#23844f",
    panel: "#bb3f39",
  };
  const CABLE_TYPES = {
    "cable-15": { label: "Elétrico 1.5mm", color: "#23844f" },
    "cable-25": { label: "Elétrico 2.5mm", color: "#2672b8" },
    "cable-4": { label: "Elétrico 4mm", color: "#d88925" },
    "cable-6": { label: "Elétrico 6mm", color: "#8757c6" },
    "cable-10": { label: "Elétrico 10mm", color: "#bb3f39" },
    "cable-cat6": { label: "Rede CAT6", color: "#0e7490" },
    "cable-cat7": { label: "Rede CAT7", color: "#4338ca" },
    "cable-fibra": { label: "Fibra Optica", color: "#0891b2" },
    "cable-coax": { label: "TV/Radio Coaxial", color: "#a16207" },
    "cable-cctv": { label: "CCTV", color: "#52605a" },
  };
  const POINT_TYPES = {
    "socket-simple": { label: "Tomada simples", base: "socket", color: "#2672b8", prefix: "T" },
    "socket-double": { label: "Tomada dupla", base: "socket", color: "#2672b8", prefix: "T" },
    "switch-simple": { label: "Interruptor simples", base: "switch", color: "#23844f", prefix: "S" },
    "switch-double": { label: "Interruptor duplo", base: "switch", color: "#23844f", prefix: "S" },
    "switch-triple": { label: "Interruptor triplo", base: "switch", color: "#23844f", prefix: "S" },
  };
  const pointBase = (type) => POINT_TYPES[type]?.base || type;
  const initialPoints = [
    {
      id: "QD1",
      type: "panel",
      x: 1650,
      y: 740,
      name: "Quadro elétrico",
      room: "Área Técnica",
      circuit: "QD",
      note: "Localização proposta; confirmar espaço e acessibilidade.",
    },
    {
      id: "L1",
      type: "light",
      x: 810,
      y: 930,
      name: "Ponto de luz 1",
      room: "Sala",
      circuit: "IL-01",
      note: "",
    },
    {
      id: "L2",
      type: "light",
      x: 1070,
      y: 930,
      name: "Ponto de luz 2",
      room: "Sala",
      circuit: "IL-01",
      note: "",
    },
    {
      id: "L3",
      type: "light",
      x: 950,
      y: 1280,
      name: "Ponto de luz 3",
      room: "Sala",
      circuit: "IL-01",
      note: "",
    },
    {
      id: "L4",
      type: "light",
      x: 1720,
      y: 850,
      name: "Luz do hall",
      room: "Hall",
      circuit: "IL-01",
      note: "",
    },
    {
      id: "L5",
      type: "light",
      x: 1440,
      y: 650,
      name: "Luz geral",
      room: "WC",
      circuit: "IL-01",
      note: "",
    },
    {
      id: "L6",
      type: "light",
      x: 1450,
      y: 700,
      name: "Luz de espelho",
      room: "WC",
      circuit: "IL-01",
      note: "",
    },
    {
      id: "L7",
      type: "light",
      x: 1480,
      y: 1130,
      name: "Luz cozinha 1",
      room: "Cozinha",
      circuit: "IL-02",
      note: "",
    },
    {
      id: "L8",
      type: "light",
      x: 1720,
      y: 1140,
      name: "Luz cozinha 2",
      room: "Cozinha",
      circuit: "IL-02",
      note: "",
    },
    {
      id: "L9",
      type: "light",
      x: 1465,
      y: 1460,
      name: "Luz zona de refeições",
      room: "Cozinha",
      circuit: "IL-02",
      note: "",
    },
    {
      id: "L10",
      type: "light",
      x: 1740,
      y: 1450,
      name: "Luz cozinha 3",
      room: "Cozinha",
      circuit: "IL-02",
      note: "",
    },
    {
      id: "S1",
      type: "switch",
      x: 1280,
      y: 1040,
      name: "Comando sala",
      room: "Sala",
      circuit: "IL-01",
      note: "",
    },
    {
      id: "S2",
      type: "switch",
      x: 1850,
      y: 900,
      name: "Comando hall",
      room: "Hall",
      circuit: "IL-01",
      note: "",
    },
    {
      id: "S3",
      type: "switch",
      x: 1550,
      y: 840,
      name: "Comando WC",
      room: "WC",
      circuit: "IL-01",
      note: "Junto à porta; validar posição.",
    },
    {
      id: "T1",
      type: "socket",
      x: 670,
      y: 830,
      name: "Tomada sala 1",
      room: "Sala",
      circuit: "TG-01",
      note: "",
    },
    {
      id: "T2",
      type: "socket",
      x: 670,
      y: 1260,
      name: "Tomada sala 2",
      room: "Sala",
      circuit: "TG-01",
      note: "",
    },
    {
      id: "T3",
      type: "socket",
      x: 900,
      y: 1510,
      name: "Tomada sala 3",
      room: "Sala",
      circuit: "TG-01",
      note: "",
    },
    {
      id: "T4",
      type: "socket",
      x: 1215,
      y: 1430,
      name: "Tomada sala 4",
      room: "Sala",
      circuit: "TG-01",
      note: "",
    },
    {
      id: "T5",
      type: "socket",
      x: 1245,
      y: 850,
      name: "Tomada sala 5",
      room: "Sala",
      circuit: "TG-01",
      note: "",
    },
    {
      id: "T6",
      type: "socket",
      x: 940,
      y: 760,
      name: "Tomada sala 6",
      room: "Sala",
      circuit: "TG-01",
      note: "",
    },
    {
      id: "T7",
      type: "socket",
      x: 1390,
      y: 1190,
      name: "Tomada bancada 1",
      room: "Cozinha",
      circuit: "TC-01",
      note: "",
    },
    {
      id: "T8",
      type: "socket",
      x: 1740,
      y: 1200,
      name: "Tomada bancada 2",
      room: "Cozinha",
      circuit: "TC-01",
      note: "",
    },
    {
      id: "T9",
      type: "socket",
      x: 1510,
      y: 1420,
      name: "Tomada bancada 3",
      room: "Cozinha",
      circuit: "TC-01",
      note: "",
    },
    {
      id: "T10",
      type: "socket",
      x: 1645,
      y: 1380,
      name: "Tomada de apoio ilha",
      room: "Cozinha",
      circuit: "TC-01",
      note: "",
    },
    {
      id: "TV1",
      type: "data",
      x: 1050,
      y: 1220,
      name: "TV / dados",
      room: "Sala",
      circuit: "IT-01",
      note: "Posição a confirmar com mobiliário.",
    },
    {
      id: "E1",
      type: "appliance",
      x: 1665,
      y: 1320,
      name: "Placa de indução",
      room: "Cozinha — ilha",
      circuit: "EQ-01",
      note: "Local visível na planta.",
    },
    {
      id: "E2",
      type: "appliance",
      x: 1600,
      y: 1125,
      name: "Frigorífico",
      room: "Cozinha",
      circuit: "EQ-02",
      note: "Localização provisória.",
    },
    {
      id: "E3",
      type: "appliance",
      x: 1640,
      y: 1125,
      name: "Máquina de lavar loiça",
      room: "Cozinha",
      circuit: "EQ-03",
      note: "Localização provisória.",
    },
    {
      id: "E4",
      type: "appliance",
      x: 1680,
      y: 1125,
      name: "Máquina de lavar roupa",
      room: "Cozinha",
      circuit: "EQ-04",
      note: "Localização provisória.",
    },
    {
      id: "E5",
      type: "appliance",
      x: 1720,
      y: 1125,
      name: "Forno",
      room: "Cozinha",
      circuit: "EQ-05",
      note: "Localização provisória.",
    },
    {
      id: "E6",
      type: "appliance",
      x: 1720,
      y: 1170,
      name: "Micro-ondas",
      room: "Cozinha",
      circuit: "EQ-06",
      note: "Localização provisória.",
    },
    {
      id: "L13",
      type: "light",
      x: 2020,
      y: 940,
      name: "Luz entrada exterior",
      room: "Exterior",
      circuit: "IL-EXT",
      note: "",
    },
    {
      id: "L14",
      type: "light",
      x: 2060,
      y: 1580,
      name: "Luz pátio",
      room: "Exterior",
      circuit: "IL-EXT",
      note: "",
    },
    {
      id: "L11",
      type: "light",
      x: 1700,
      y: 1250,
      name: "Iluminação ilha 1",
      room: "Cozinha",
      circuit: "IL-02",
      note: "Ilha da cozinha",
    },
    {
      id: "L12",
      type: "light",
      x: 1760,
      y: 1300,
      name: "Iluminação ilha 2",
      room: "Cozinha",
      circuit: "IL-02",
      note: "Ilha da cozinha",
    },
    {
      id: "T11",
      type: "socket",
      x: 1940,
      y: 1030,
      name: "Tomada exterior",
      room: "Exterior",
      circuit: "TG-EXT",
      note: "Modelo/índice de proteção a definir.",
    },
  ];
  const initialRoutes = [
    {
      id: "R-IL1",
      type: "light",
      name: "Iluminação principal",
      points: [
        [1650, 740],
        [1740, 760],
        [1780, 850],
        [1770, 980],
        [1700, 1080],
        [1500, 1085],
        [1300, 1085],
        [1100, 1085],
        [850, 1085],
      ],
    },
    {
      id: "R-TG1",
      type: "socket",
      name: "Tomadas gerais",
      points: [
        [1650, 740],
        [1744, 770],
        [1800, 860],
        [1790, 990],
        [1722, 1088],
        [1500, 1088],
        [1300, 1088],
        [1100, 1088],
        [850, 1088],
      ],
    },
    {
      id: "R-EQ1",
      type: "appliance",
      name: "Alimentações cozinha",
      points: [
        [1650, 740],
        [1665, 820],
        [1685, 980],
        [1695, 1080],
        [1680, 1200],
        [1660, 1160],
        [1630, 1125],
        [1730, 1125],
      ],
    },
    {
      id: "R-TV1",
      type: "data",
      name: "Dados / TV",
      points: [
        [1300, 1088],
        [1180, 1160],
        [1050, 1220],
      ],
    },
  ];
  let state = ProjectStore.emptyState();
  let currentImageName = "";
  let currentImageUrl = "";
  let hasUnsavedChanges = false;
  let planWidth = 2325;
  let planHeight = 2133;
  let tool = "select",
    selectedCable = "cable-15",
    selectedPoint = null,
    selectedId = null,
    selectedRouteId = null,
    zoom = 100,
    draft = [];
  const svg = document.getElementById("plan"),
    baseImage = document.getElementById("baseImage"),
    emptyProject = document.getElementById("emptyProject"),
    drawing = document.getElementById("drawing"),
    pointsG = document.getElementById("points"),
    routesG = document.getElementById("routes"),
    draftG = document.getElementById("draftLayer"),
    previewG = document.getElementById("previewLayer");
  const hint = document.getElementById("toolHint"),
    inspector = document.getElementById("inspector"),
    toast = document.getElementById("toast");
  const app = document.getElementById("app"),
    themeToggle = document.getElementById("themeToggle");
  function applyTheme(mode) {
    const dark = mode === "dark";
    app.classList.toggle("theme-dark", dark);
    // Dialogs live outside .app, so mirror the theme on <body> as well.
    document.body.classList.toggle("theme-dark", dark);
    themeToggle.textContent = dark ? "◑ Modo claro" : "◐ Modo escuro";
    themeToggle.setAttribute(
      "aria-label",
      dark ? "Ativar modo claro" : "Ativar modo escuro",
    );
    themeToggle.setAttribute("aria-pressed", String(dark));
    localStorage.setItem("eletroplanta-theme", dark ? "dark" : "light");
  }
  const urlTheme = new URLSearchParams(location.search).get("theme");
  applyTheme(
    urlTheme === "dark" || urlTheme === "light"
      ? urlTheme
      : localStorage.getItem("eletroplanta-theme") || "light",
  );
  themeToggle.addEventListener("click", () =>
    applyTheme(app.classList.contains("theme-dark") ? "light" : "dark"),
  );
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const EQUIPMENT_COLORS = {
    tv: "#8e44ad",
    induction: "#c0392b",
    oven: "#d35400",
    microwave: "#16a085",
    fridge: "#2980b9",
    "heat-pump": "#27ae60",
    dishwasher: "#f39c12",
    "washing-machine": "#7f8c8d",
  };
  const EQUIPMENT_META = {
    tv: { prefix: "TV", label: "TV" },
    induction: { prefix: "AI", label: "Placa de Indução" },
    oven: { prefix: "FO", label: "Forno" },
    microwave: { prefix: "MO", label: "Micro-ondas" },
    fridge: { prefix: "FR", label: "Frigorífico" },
    "heat-pump": { prefix: "BC", label: "Bomba de Calor" },
    dishwasher: { prefix: "MLL", label: "Máquina de Lavar Louça" },
    "washing-machine": { prefix: "MLR", label: "Máquina de Lavar Roupa" },
  };
  function color(type) {
    return CABLE_TYPES[type]?.color || POINT_TYPES[type]?.color || COLORS[type] || EQUIPMENT_COLORS[type] || "#52605a";
  }
  function svgPoint(x, y) {
    return `${x},${y}`;
  }
  const EQUIPMENT_RULES = [
    ["tv", /tv|televis/i],
    ["induction", /indu[cç][aã]o|placa/i],
    ["oven", /forno/i],
    ["microwave", /micro[- ]?ondas/i],
    ["fridge", /frigor[ií]fico|frigor[ií]fica/i],
    ["heat-pump", /bomba de calor/i],
    ["dishwasher", /lava[lL]?[aã]o?[ -]?loi[cç]a|m[aá]quina de lavar loi[cç]a/i],
    ["washing-machine", /m[aá]quina de lavar roupa|lavar roupa/i],
  ];
  function equipmentCategories(point) {
    const haystack = `${point.name || ""} ${point.note || ""} ${point.room || ""}`;
    return EQUIPMENT_RULES.filter(([, pattern]) => pattern.test(haystack)).map(([key]) => key);
  }
  function render() {
    routesG.innerHTML = "";
    pointsG.innerHTML = "";
    draftG.innerHTML = "";
    previewG.innerHTML = "";
    const visible = {
      light: document.querySelector('[data-layer="light"]').checked,
      socket: document.querySelector('[data-layer="socket"]').checked,
      appliance: document.querySelector('[data-layer="appliance"]').checked,
      data: document.querySelector('[data-layer="data"]').checked,
    };
    const visibleEquipment = Object.fromEntries(
      [...document.querySelectorAll("[data-equipment]")].map((input) => [input.dataset.equipment, input.checked])
    );
    const equipmentVisible = (point) => {
      if (point.type !== "appliance" && point.type !== "data") return true;
      const categories = equipmentCategories(point);
      if (!categories.length) return true;
      return categories.some((key) => visibleEquipment[key]);
    };
    state.routes.forEach((r) => {
      if (!CABLE_TYPES[r.type] && !visible[r.type]) return;
      const pts = r.points.map((p) => p.join(",")).join(" ");
      routesG.insertAdjacentHTML(
        "beforeend",
        `<polyline class="route-line ${r.id === selectedRouteId ? "selected" : ""}" data-route-id="${esc(r.id)}" points="${pts}" stroke="${color(r.type)}"><title>${esc(r.name)}</title></polyline>`,
      );
    });
    if (draft.length) {
      draftG.innerHTML = `<polyline class="route-draft" points="${draft.map((p) => p.join(",")).join(" ")}"/>`;
    }
    state.points.forEach((p) => {
      const base = pointBase(p.type);
      if (
        (base === "data" && !visible.data) ||
        (["light", "socket", "appliance"].includes(base) && !visible[base]) ||
        (base === "switch" && !visible.light)
      )
        return;
      const categories = equipmentCategories(p);
      if ((p.type === "appliance" || p.type === "data") && !equipmentVisible(p)) return;
      const col = color(p.type),
        sel = p.id === selectedId ? "selected" : "";
      let shape = "";
      if (base === "light")
        shape = `<circle cx="${p.x}" cy="${p.y}" r="17" stroke="${col}"/><path d="M${p.x - 10} ${p.y - 10}l20 20M${p.x + 10} ${p.y - 10}l-20 20" stroke="${col}" stroke-width="5"/>`;
      else if (base === "socket") {
        if (p.type === "socket-double") {
          shape = `<circle cx="${p.x - 9}" cy="${p.y}" r="10" stroke="${col}"/><circle cx="${p.x + 9}" cy="${p.y}" r="10" stroke="${col}"/><path d="M${p.x - 12} ${p.y - 3}v6M${p.x - 6} ${p.y - 3}v6M${p.x + 6} ${p.y - 3}v6M${p.x + 12} ${p.y - 3}v6" stroke="${col}" stroke-width="3"/>`;
        } else {
          shape = `<circle cx="${p.x}" cy="${p.y}" r="17" stroke="${col}"/><path d="M${p.x - 5} ${p.y - 5}v10M${p.x + 5} ${p.y - 5}v10" stroke="${col}" stroke-width="4"/>`;
        }
      }
      else if (base === "switch") {
        const gang = p.type === "switch-double" ? "2" : p.type === "switch-triple" ? "3" : "";
        shape = `<polygon points="${p.x},${p.y - 19} ${p.x + 19},${p.y} ${p.x},${p.y + 19} ${p.x - 19},${p.y}" stroke="${col}"/><text x="${p.x}" y="${p.y + 7}" text-anchor="middle" stroke="none" fill="${col}" font-size="18">S${gang}</text>`;
      }
      else if (EQUIPMENT_COLORS[p.type])
        shape = `<rect x="${p.x - 16}" y="${p.y - 16}" width="32" height="32" rx="3" fill="${col}" stroke="#fff"/><text x="${p.x}" y="${p.y + 6}" text-anchor="middle" stroke="none" fill="#fff" font-size="14">${(EQUIPMENT_META[p.type]?.label || p.type).slice(0, 3).toUpperCase()}</text>`;
      else if (p.type === "appliance")
        shape = `<rect x="${p.x - 16}" y="${p.y - 16}" width="32" height="32" rx="3" stroke="${col}"/><text x="${p.x}" y="${p.y + 6}" text-anchor="middle" stroke="none" fill="${col}" font-size="16">E</text>`;
      else if (p.type === "data")
        shape = `<rect x="${p.x - 16}" y="${p.y - 16}" width="32" height="32" rx="3" stroke="${col}"/><text x="${p.x}" y="${p.y + 6}" text-anchor="middle" stroke="none" fill="${col}" font-size="15">D</text>`;
      else
        shape = `<rect x="${p.x - 22}" y="${p.y - 17}" width="44" height="34" rx="3" fill="${col}" stroke="#fff"/><text x="${p.x}" y="${p.y + 5}" text-anchor="middle" stroke="none" fill="#fff" font-size="15">QD</text>`;
      pointsG.insertAdjacentHTML(
        "beforeend",
        `<g class="point ${sel}" data-id="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.name)}" fill="${col}">${shape}<text x="${p.x + 24}" y="${p.y - 18}">${esc(p.id)}</text><title>${esc(p.name)} · ${esc(p.room)}</title></g>`,
      );
    });
    document.querySelectorAll(".point").forEach((el) =>
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (tool === "route") {
          const p = state.points.find((x) => x.id === el.dataset.id);
          if (p) addRouteVertex(p.x, p.y, p);
          return;
        }
        selectPoint(el.dataset.id);
      }),
    );
    routesG.querySelectorAll(".route-line").forEach((el) =>
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        selectRoute(el.dataset.routeId);
      }),
    );
    document.getElementById("pointCount").textContent =
      `${state.points.length} pontos`;
    renderInspector();
  }
  function renderInspector() {
    const p = state.points.find((x) => x.id === selectedId);
    const r = state.routes.find((x) => x.id === selectedRouteId);
    if (r) {
      inspector.innerHTML = `<div class="badge-row"><span class="badge badge-route">Cabo</span><span class="badge">${esc(CABLE_TYPES[r.type]?.label || r.type)}</span></div><div class="property-title">${esc(r.id)} · ${esc(r.name)}</div><div class="property-sub">Percurso de cabo selecionado</div>
    <div class="field"><label>Identificação</label><input id="rName" value="${esc(r.name)}"></div>
    <div class="field"><label>Circuito associado</label><input id="rCircuit" value="${esc(r.circuit || "A atribuir")}"></div>
    <div class="inspector-card"><strong>Traçado</strong><small>${r.points.length} vértices · tipo: ${esc(CABLE_TYPES[r.type]?.label || r.type)}</small></div>
    <button class="delete-btn" id="deleteRoute">Remover percurso</button>`;
      document.getElementById("rName").addEventListener("input", (e) => {
        r.name = e.target.value;
        markUnsaved();
        const title = routesG.querySelector(
          `[data-route-id="${CSS.escape(r.id)}"] title`,
        );
        if (title) title.textContent = r.name;
      });
      document.getElementById("rCircuit").addEventListener("input", (e) => {
        r.circuit = e.target.value;
        markUnsaved();
      });
      document.getElementById("deleteRoute").addEventListener("click", () => {
        state.routes = state.routes.filter((x) => x.id !== r.id);
        selectedRouteId = null;
        render();
        markUnsaved();
      });
      return;
    }
    if (!p) {
      inspector.innerHTML = currentImageName
        ? '<div class="empty-state"><div class="empty-icon">◎</div><div class="property-title">Nenhum elemento selecionado</div><div class="property-sub">Seleciona um símbolo ou percurso na planta.</div><div class="empty">Os pontos e percursos são uma proposta de estudo. A posição final, os circuitos e o dimensionamento técnico devem ser confirmados antes da execução.</div></div>'
        : '<div class="empty-state"><div class="empty-icon">▣</div><div class="property-title">Sem projeto aberto</div><div class="property-sub">Usa “Abrir Imagem + JSON” para escolher a planta.</div><div class="empty">Os pontos e percursos são uma proposta de estudo. Confirma as posições e circuitos antes da execução.</div></div>';
      return;
    }
    inspector.innerHTML = `<div class="badge-row"><span class="badge">${esc(pointBase(p.type) === "switch" ? "Comando" : pointBase(p.type) === "socket" ? "Tomada" : pointBase(p.type) === "light" ? "Iluminação" : pointBase(p.type) === "appliance" ? "Equipamento" : p.type === "data" ? "Dados / TV" : p.type === "panel" ? "Quadro" : "Ponto")}</span></div><div class="property-title">${esc(p.id)} · ${esc(p.name)}</div><div class="property-sub">${esc(EQUIPMENT_META[p.type]?.label || POINT_TYPES[p.type]?.label || (p.type === "appliance" ? "Equipamento" : p.type === "light" ? "Iluminação" : p.type === "socket" ? "Tomada" : p.type === "switch" ? "Comando" : p.type === "data" ? "Dados / TV" : "Quadro"))}</div>
   <div class="field"><label>Identificação</label><input id="fName" value="${esc(p.name)}"></div>
   <div class="field"><label>Compartimento</label><input id="fRoom" value="${esc(p.room)}"></div>
   <div class="field"><label>Circuito de estudo</label><input id="fCircuit" value="${esc(p.circuit)}"></div>
   <div class="field"><label>Nota</label><input id="fNote" value="${esc(p.note)}"></div>
   <div class="inspector-card"><strong style="font-size:10px">Posição na imagem</strong><small>x ${Math.round(p.x)} · y ${Math.round(p.y)} px<br>Coordenadas da imagem, não cotas de obra.</small></div>
   <button class="delete-btn" id="deletePoint">Remover ponto</button>`;
    ["fName", "fRoom", "fCircuit", "fNote"].forEach((id, i) =>
      document.getElementById(id).addEventListener("input", (e) => {
        const keys = ["name", "room", "circuit", "note"];
        p[keys[i]] = e.target.value;
        markUnsaved();
        document.querySelector(
          `[data-id="${CSS.escape(p.id)}"] title`,
        ).textContent = `${p.name} · ${p.room}`;
      }),
    );
    document.getElementById("deletePoint").addEventListener("click", () => {
      state.points = state.points.filter((x) => x.id !== p.id);
      selectedId = null;
      render();
      markUnsaved();
    });
  }
  function selectPoint(id) {
    selectedId = id;
    selectedRouteId = null;
    render();
  }
  function selectRoute(id) {
    selectedRouteId = id;
    selectedId = null;
    render();
  }
  function updateRouteActions() {
    document.getElementById("routeActions").hidden = tool !== "route";
    document.getElementById("finishRouteBtn").classList.toggle(
      "blink",
      tool === "route" && draft.length >= 1,
    );
  }
  function setTool(t) {
    if (!POINT_TYPES[t]) selectedPoint = null;
    tool = t;
    document
      .querySelectorAll(".tool")
      .forEach((b) => b.classList.toggle("active", b.dataset.tool === t));
    document.querySelectorAll(".route-tool").forEach((b) =>
      b.classList.toggle("active", tool === "route" && b.dataset.route === selectedCable)
    );
    document.querySelectorAll(".socket-tool, .switch-tool").forEach((b) =>
      b.classList.toggle("active", b.dataset.point === selectedPoint)
    );
    updateRouteActions();
    const cableLabel = CABLE_TYPES[selectedCable]?.label || "Elétrico 1.5mm";
    document.getElementById("modeStatus").textContent =
      "Modo: " +
      {
        select: "selecionar",
        light: "inserir ponto de luz",
        socket: "inserir tomada",
        switch: "inserir interruptor",
        ...Object.fromEntries(Object.entries(POINT_TYPES).map(([key, meta]) => [key, `inserir ${meta.label.toLowerCase()}`])),
        appliance: "inserir equipamento genérico",
        route: `desenhar percurso · ${cableLabel}`,
        ...Object.fromEntries(Object.entries(EQUIPMENT_META).map(([key, meta]) => [key, `inserir ${meta.label.toLowerCase()}`])),
      }[t];
    hint.textContent =
      t === "route"
        ? "Clica em sequência na planta e depois em “Concluir percurso”."
        : t === "select"
          ? "Seleciona um símbolo ou traçado na planta para editar ou remover."
          : "Clica num local da planta para inserir o símbolo selecionado.";
  }
  document
    .querySelectorAll(".tool")
    .forEach((b) => b.addEventListener("click", () => setTool(b.dataset.tool)));
  document.querySelectorAll(".route-tool").forEach((b) =>
    b.addEventListener("click", () => {
      selectedCable = b.dataset.route;
      selectedPoint = null;
      setTool("route");
      document.querySelector(".route-details").open = true;
    }),
  );
  document.querySelectorAll(".socket-tool, .switch-tool").forEach((b) =>
    b.addEventListener("click", () => {
      selectedPoint = b.dataset.point;
      setTool(selectedPoint);
      b.closest("details").open = true;
    }),
  );
  document
    .querySelectorAll("[data-layer]")
    .forEach((x) => x.addEventListener("change", render));
  document
    .querySelectorAll("[data-equipment]")
    .forEach((input) => input.addEventListener("change", render));
  const applianceLayer = document.querySelector('[data-layer="appliance"]');
  applianceLayer.addEventListener("change", () => {
    const checked = applianceLayer.checked;
    document.querySelectorAll("[data-equipment]").forEach((input) => { input.checked = checked; });
    render();
  });
  function svgCoords(ev) {
    const p = svg.createSVGPoint();
    p.x = ev.clientX;
    p.y = ev.clientY;
    const q = p.matrixTransform(svg.getScreenCTM().inverse());
    return [Math.max(0, Math.min(planWidth, q.x)), Math.max(0, Math.min(planHeight, q.y))];
  }
  document.getElementById("hitArea").addEventListener("mousemove", (ev) => {
    const [x, y] = svgCoords(ev);
    document.getElementById("coords").textContent =
      `x ${Math.round(x)} · y ${Math.round(y)}`;
    if (tool !== "route" || !draft.length) return;
    const last = draft[draft.length - 1];
    const col = color(selectedCable);
    previewG.innerHTML =
      `<line class="preview-line" x1="${last[0]}" y1="${last[1]}" x2="${Math.round(x)}" y2="${Math.round(y)}" stroke="${col}"/>` +
      `<circle class="preview-anchor" cx="${last[0]}" cy="${last[1]}" r="24" stroke="${col}"/>`;
  });
  // A cable cannot start from empty space: its first vertex must snap to an
  // existing visible point (light, socket, switch, equipment, panel or data).
  const SNAP_RADIUS = 40;
  function pointNear(x, y) {
    let best = null;
    let bestDist = SNAP_RADIUS;
    const visibleIds = new Set([...pointsG.querySelectorAll(".point")].map((el) => el.dataset.id));
    state.points.forEach((p) => {
      if (!visibleIds.has(p.id)) return;
      const d = Math.hypot(p.x - x, p.y - y);
      if (d <= bestDist) { bestDist = d; best = p; }
    });
    return best;
  }
  function addRouteVertex(x, y, fromPoint) {
    const anchor = fromPoint || pointNear(x, y);
    if (!draft.length && !anchor) {
      showCountdownToast("Começa o cabo num ponto de luz, tomada ou equipamento.");
      return;
    }
    const vertex = anchor ? [anchor.x, anchor.y] : [Math.round(x), Math.round(y)];
    draft.push(vertex);
    render();
    updateRouteActions();
  }
  document.getElementById("hitArea").addEventListener("click", (ev) => {
    if (ev.target.closest(".point")) return;
    const [x, y] = svgCoords(ev);
    if (tool === "route") {
      addRouteVertex(x, y);
      return;
    }
    if (tool === "select") {
      selectedId = null;
      selectedRouteId = null;
      render();
      return;
    }
    const prefix = {
      light: "L",
      socket: "T",
      switch: "S",
      appliance: "E",
      ...Object.fromEntries(Object.entries(POINT_TYPES).map(([key, meta]) => [key, meta.prefix])),
      ...Object.fromEntries(Object.entries(EQUIPMENT_META).map(([key, meta]) => [key, meta.prefix])),
    }[tool];
    const n = state.points.filter((p) => p.type === tool).length + 1;
    const id = prefix + String(n).padStart(2, "0");
    const label = {
      light: "Ponto de luz",
      socket: "Tomada",
      switch: "Interruptor",
      appliance: "Equipamento",
      ...Object.fromEntries(Object.entries(POINT_TYPES).map(([key, meta]) => [key, meta.label])),
      ...Object.fromEntries(Object.entries(EQUIPMENT_META).map(([key, meta]) => [key, meta.label])),
    }[tool];
    const p = {
      id,
      type: tool,
      x: Math.round(x),
      y: Math.round(y),
      name: `${label} ${n}`,
      room: "Por identificar",
      circuit: "A atribuir",
      note: "",
    };
    state.points.push(p);
    selectedId = id;
    selectedRouteId = null;
    render();
    markUnsaved();
  });
  document.getElementById("finishRouteBtn").addEventListener("click", () => {
    if (draft.length < 2) {
      showToast("Marca pelo menos dois pontos para criar o percurso.");
      return;
    }
    const n = state.routes.length + 1;
    const route = {
      id: "R-" + n,
      type: selectedCable,
      name: CABLE_TYPES[selectedCable]?.label || "Percurso " + n,
      circuit: "A atribuir",
      points: [...draft],
    };
    state.routes.push(route);
    draft = [];
    updateRouteActions();
    selectedRouteId = route.id;
    selectedId = null;
    render();
    markUnsaved();
    showToast(
      "Percurso criado. Podes selecioná-lo e removê-lo no painel da direita.",
    );
  });
  document.getElementById("clearRouteBtn").addEventListener("click", () => {
    draft = [];
    updateRouteActions();
    render();
  });
  document.getElementById("undoBtn").addEventListener("click", () => {
    if (draft.length) {
      draft.pop();
      updateRouteActions();
      render();
    } else if (state.points.length > 0) {
      state.points.pop();
      render();
      markUnsaved();
    } else showToast("Nada para desfazer nesta demonstração.");
  });
  function markUnsaved() {
    hasUnsavedChanges = true;
    document.getElementById("saveState").innerHTML =
      '<i style="background:#d48c32"></i> Alterações por guardar';
  }
  function markSaved(message) {
    hasUnsavedChanges = false;
    document.getElementById("saveState").innerHTML =
      "<i></i> " + esc(message || "Sem alterações por guardar");
  }
  function imageBlobWithProjectMetadata() {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = planWidth;
        canvas.height = planHeight;
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("Não foi possível preparar a imagem para guardar."));
          return;
        }
        context.drawImage(image, 0, 0, planWidth, planHeight);
        canvas.toBlob(async (pngBlob) => {
          if (!pngBlob) {
            reject(new Error("O navegador não conseguiu criar o PNG."));
            return;
          }
          try {
            const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
            const documentData = ProjectStore.makeProjectDocument(currentImageName, state);
            const output = ProjectStore.embedProjectMetadata(pngBytes, documentData);
            resolve(new Blob([output], { type: "image/png" }));
          } catch (error) {
            reject(error);
          }
        }, "image/png");
      };
      image.onerror = () => reject(new Error("Não foi possível ler a imagem aberta."));
      image.src = currentImageUrl;
    });
  }
  async function save() {
    if (!currentImageName) {
      showToast("Abre uma imagem antes de guardar.");
      return;
    }
    try {
      const documentData = ProjectStore.makeProjectDocument(currentImageName, state);
      const jsonBlob = new Blob([JSON.stringify(documentData, null, 2)], { type: "application/json" });
      const filename = ProjectStore.projectFilenameForImage(currentImageName);
      const url = URL.createObjectURL(jsonBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      markSaved(`Ficheiro JSON: ${filename}`);
      showToast(`Projeto guardado como JSON: ${filename}.`);
    } catch (error) {
      console.error(error);
      showToast("Não foi possível guardar o ficheiro JSON.");
    }
  }
  document.getElementById("saveBtn").addEventListener("click", save);

  const pdfDialog = document.getElementById("pdfConfirmDialog");
  const pdfText = document.getElementById("pdfConfirmText");
  const exportPdfBtn = document.getElementById("exportPdfBtn");

  function activeLayerSummary() {
    const layers = [...document.querySelectorAll("[data-layer]")].filter((input) => input.checked).map((input) => input.dataset.layer);
    const equipment = [...document.querySelectorAll("[data-equipment]")].filter((input) => input.checked).map((input) => input.dataset.equipment);
    return { layers, equipment };
  }

  // Counts come from what is actually drawn and visible, not from the sidebar.
  function drawingCounts() {
    const on = (sel) => !!document.querySelector(sel)?.checked;
    const layerOn = (l) => on(`[data-layer="${l}"]`);
    const equipOn = (k) => on(`[data-equipment="${k}"]`);
    const visiblePoint = (p) => {
      if (p.type === "light" || pointBase(p.type) === "switch") return layerOn("light");
      if (pointBase(p.type) === "socket") return layerOn("socket");
      if (p.type === "data") return layerOn("data");
      if (p.type === "appliance") return layerOn("appliance");
      if (p.type === "panel") return true;
      return equipOn(p.type);
    };
    const points = state.points.filter(visiblePoint);
    const routes = state.routes.filter((r) => !!CABLE_TYPES[r.type] || layerOn(r.type));
    const activeLayers = new Set(routes.map((r) => r.type));
    points.forEach((p) => {
      const base = pointBase(p.type);
      if (["light", "switch"].includes(base)) activeLayers.add("light");
      else if (["socket", "data", "appliance", "panel"].includes(base)) activeLayers.add(base);
    });
    const equipment = points.filter((p) =>
      p.type === "appliance" || p.type === "data" || !!EQUIPMENT_COLORS[p.type]
    ).length;
    return { layers: [...activeLayers], equipment, points, routes };
  }

  function buildPdfSheet() {
    const wrap = document.getElementById("pdfPlanWrap");
    const clone = svg.cloneNode(true);
    clone.removeAttribute("id");
    clone.querySelectorAll(".selected").forEach((el) => el.classList.remove("selected"));
    clone.setAttribute("width", planWidth);
    clone.setAttribute("height", planHeight);
    clone.querySelectorAll("text").forEach((el) => { el.setAttribute("font-family", "Arial"); });
    wrap.replaceChildren(clone);
    const summary = activeLayerSummary();
    document.getElementById("pdfSheetVersion").textContent = currentImageName ? "Projeto aberto" : "Sem projeto";
    document.getElementById("pdfNotes").textContent =
      `Camadas ativas: ${summary.layers.join(", ") || "nenhuma"}. Equipamentos ativos: ${summary.equipment.join(", ") || "nenhum"}.`;
    const legend = [
      ["Iluminação / comandos", "#23844f"],
      ["Tomadas gerais", "#2672b8"],
      ["Equipamentos", "#d88925"],
      ["Dados / TV", "#8757c6"],
      ["Quadro proposto", "#bb3f39"],
      ...Object.entries(EQUIPMENT_COLORS),
    ];
    const list = document.getElementById("pdfLegend");
    list.replaceChildren();
    legend.forEach(([label, color]) => {
      const li = document.createElement("li");
      const swatch = document.createElement("span");
      swatch.className = "pdf-swatch";
      swatch.style.background = color;
      const text = document.createElement("span");
      text.textContent = label;
      li.append(swatch, text);
      list.append(li);
    });
    return summary;
  }

  async function currentImageAsJpeg() {
    if (!currentImageUrl) throw new Error("A imagem da planta não está disponível.");
    const image = new Image();
    image.crossOrigin = "anonymous";
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error("Não foi possível ler a imagem da planta."));
      image.src = currentImageUrl;
    });
    const scale = Math.min(1, 2400 / image.naturalWidth);
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.92);
  }

  function snapshotSvgToJpeg() {
    return new Promise((resolve, reject) => {
      const source = document.querySelector("#pdfPlanWrap svg");
      if (!source) { reject(new Error("A planta não está disponível para exportar.")); return; }
      const clone = source.cloneNode(true);
      const imageEl = clone.querySelector("image");
      if (imageEl) imageEl.remove();
      const xml = new XMLSerializer().serializeToString(clone);
      const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
      const img = new Image();
      img.onload = () => {
        try {
          const scale = Math.min(2, 2400 / planWidth);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(planWidth * scale);
          canvas.height = Math.round(planHeight * scale);
          const ctx = canvas.getContext("2d");
          if (imageEl) { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height); }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/png"));
        } catch (error) { reject(error); }
      };
      img.onerror = () => reject(new Error("Não foi possível preparar a imagem da planta."));
      img.src = url;
    });
  }

  async function generatePdf() {
  if (!currentImageName) throw new Error("Abre um projeto antes de exportar o PDF.");
  if (!planWidth || !planHeight || planWidth <= 0 || planHeight <= 0) {
    throw new Error("A planta não está disponível para exportação. Abre e carrega a imagem novamente.");
  }
  const rgbHex = (hex) => {
    const h = String(hex || "").replace("#", "");
    if (h.length === 6) return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    if (h.length === 3) return [parseInt(h[0] + h[0], 16), parseInt(h[1] + h[1], 16), parseInt(h[2] + h[2], 16)];
    return [32, 43, 40];
  };
  const isRouteVisible = (type) =>
    !!CABLE_TYPES[type] || !!document.querySelector(`[data-layer="${type}"]`)?.checked;
  const isActiveLayer = (layer) => !!document.querySelector(`[data-layer="${layer}"]`)?.checked;
  const isEquipmentActive = (key) => !!document.querySelector(`[data-equipment="${key}"]`)?.checked;
  const isPointVisible = (p) => {
    if (p.type === "light") return isActiveLayer("light");
    if (pointBase(p.type) === "socket") return isActiveLayer("socket");
    if (pointBase(p.type) === "switch") return isActiveLayer("light");
    if (p.type === "data") return isActiveLayer("data");
    if (p.type === "panel") return true;
    if (p.type === "appliance") return isActiveLayer("appliance");
    return isEquipmentActive(p.type);
  };
  const { layers, equipment } = activeLayerSummary();
  const background = await currentImageAsJpeg();
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a3" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  doc.setFillColor(23, 32, 51);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("ESQUEMA PRELIMINAR DE CABOS — VIVENDA", 18, 18);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(75, 85, 99);
  doc.text("Exportado com as camadas ativas · estudo preliminar, sem escala elétrica confirmada", 18, 25);
  doc.setDrawColor(209, 213, 219);
  doc.line(18, 29, pageW - 18, 29);
  // Layout: the legend sits immediately to the right of the plan image.
  // Everything is derived from the real page size so nothing overflows.
  const imgX = 18, imgY = 36;
  const legendGap = 8;
  const legendW = 78;
  const legendX = pageW - 18 - legendW;
  const imageMaxW = legendX - imgX - legendGap;
  const imageMaxH = pageH - 58;
  const ratio = Math.min(imageMaxW / planWidth, imageMaxH / planHeight);
  const imageW = planWidth * ratio;
  const imageH = planHeight * ratio;
  // If the plan is narrower than the available width, pull the legend closer.
  const legendLeft = Math.min(legendX, imgX + imageW + legendGap);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...rgbHex("#171f33"));
  doc.text("LEGENDA E CRITÉRIOS", legendLeft, 42);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);

  const isLayerOn = (layer) => !!document.querySelector(`[data-layer="${layer}"]`)?.checked;
  const isEquipOn = (key) => !!document.querySelector(`[data-equipment="${key}"]`)?.checked;

  // Only content that is present in the drawing AND active in the layers.
  const drawn = state.points.filter(isPointVisible);
  const drawnRoutes = state.routes.filter((r) => isRouteVisible(r.type));
  const countType = (type) => drawn.filter((p) => pointBase(p.type) === type).length;
  const countRouteType = (type) => drawnRoutes.filter((r) => r.type === type).length;

  const rows = [];
  const addRow = (color, label, count) => { if (count > 0) rows.push([color, label]); };
  addRow("#23844f", "Iluminação / comandos", countType("light") + countType("switch") + countRouteType("light"));
  addRow("#2672b8", "Tomadas gerais", countType("socket") + countRouteType("socket"));
  addRow("#d88925", "Equipamentos", countType("appliance") + countRouteType("appliance"));
  addRow("#8757c6", "Dados / TV", countType("data") + countRouteType("data"));
  addRow("#bb3f39", "Quadro proposto", countType("panel"));
  Object.entries(EQUIPMENT_COLORS).forEach(([key, hex]) => {
    if (!isEquipOn(key)) return;
    const n = drawn.filter((p) => equipmentCategories(p).includes(key)).length;
    addRow(hex, EQUIPMENT_META[key]?.label || key, n);
  });
  Object.entries(CABLE_TYPES).forEach(([key, meta]) => {
    addRow(meta.color, meta.label, drawnRoutes.filter((r) => r.type === key).length);
  });

  // Dashed swatches matching the cable routes drawn on the plan.
  const legendDash = [2, 1.5];
  let ly = 50;
  rows.forEach(([color, label]) => {
    doc.setDrawColor(color);
    doc.setLineWidth(0.9);
    doc.setLineDash(legendDash, 0);
    doc.line(legendLeft, ly - 1.4, legendLeft + 12, ly - 1.4);
    doc.setLineDash([], 0);
    const lines = doc.splitTextToSize(label, legendW - 16);
    doc.setTextColor(...rgbHex("#26323f"));
    doc.text(lines, legendLeft + 16, ly);
    ly += Math.max(6.5, lines.length * 4.2 + 2);
  });

  // Draw a mini symbol to the left of a quantity row.
  const symbol = (kind, x, y) => {
    const s = 2.2;
    doc.setLineWidth(0.35);
    if (kind === "light" || kind === "socket") {
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(...rgbHex(color(kind)));
      doc.circle(x, y - 0.9, s * 0.8, "FD");
      if (kind === "light") {
        doc.line(x - s * 0.55, y - 1.45, x + s * 0.55, y - 0.35);
        doc.line(x + s * 0.55, y - 1.45, x - s * 0.55, y - 0.35);
      } else {
        doc.line(x - s * 0.3, y - 1.5, x - s * 0.3, y - 0.3);
        doc.line(x + s * 0.3, y - 1.5, x + s * 0.3, y - 0.3);
      }
    } else if (kind === "switch") {
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(...rgbHex(color("switch")));
      doc.line(x, y - s, x + s, y - 0.9);
      doc.line(x + s, y - 0.9, x, y + 0.2);
      doc.line(x, y + 0.2, x - s, y - 0.9);
      doc.line(x - s, y - 0.9, x, y - s);
    } else if (kind === "routes" || CABLE_TYPES[kind]) {
      doc.setDrawColor(...rgbHex(CABLE_TYPES[kind]?.color || "#23844f"));
      doc.setLineDash([1, 0.8], 0);
      doc.line(x - s, y - 0.8, x + s, y - 0.8);
      doc.setLineDash([], 0);
    } else {
      const hex = kind === "panel" ? "#bb3f39" : kind === "data" ? "#8757c6"
        : kind === "appliance" ? "#d88925" : EQUIPMENT_COLORS[kind] || "#52605a";
      doc.setFillColor(...rgbHex(hex));
      doc.setDrawColor(255, 255, 255);
      doc.rect(x - s, y - s - 0.4, s * 2, s * 2, "FD");
      const letter = kind === "panel" ? "QD" : kind === "data" ? "D"
        : kind === "appliance" ? "E" : (EQUIPMENT_META[kind]?.prefix || "").slice(0, 2);
      if (letter) {
        doc.setFontSize(3.6);
        doc.setTextColor(255, 255, 255);
        doc.text(letter, x, y + 0.6, { align: "center" });
        doc.setFontSize(7.5);
      }
    }
  };

  // Quantities of every tool actually used in the drawing.
  ly += 3;
  doc.setDrawColor(209, 213, 219);
  doc.setLineWidth(0.4);
  doc.line(legendLeft, ly - 2, legendLeft + legendW, ly - 2);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...rgbHex("#171f33"));
  doc.text("QUANTIDADES NO DESENHO", legendLeft, ly + 3);
  ly += 8;
  doc.setFont("helvetica", "normal");
  const qty = [
    ["Pontos de luz", countType("light"), "light"],
    ["Tomadas", countType("socket"), "socket"],
    ["Interruptores", countType("switch"), "switch"],
    ["Quadro", countType("panel"), "panel"],
    ["Equipamentos", countType("appliance"), "appliance"],
    ["Pontos de dados", countType("data"), "data"],
    ["Percursos", drawnRoutes.length, "routes"],
  ];
  Object.keys(EQUIPMENT_COLORS).forEach((key) => {
    const n = drawn.filter((p) => equipmentCategories(p).includes(key)).length;
    if (n) qty.push([EQUIPMENT_META[key]?.label || key, n, key]);
  });
  Object.keys(CABLE_TYPES).forEach((key) => {
    const n = drawnRoutes.filter((r) => r.type === key).length;
    if (n) qty.push([CABLE_TYPES[key].label, n, key]);
  });
  qty.filter(([, n]) => n > 0).forEach(([label, n, kind]) => {
    symbol(kind, legendLeft + 3, ly - 0.9);
    doc.setTextColor(...rgbHex("#374151"));
    doc.text(label, legendLeft + 10, ly);
    doc.setTextColor(...rgbHex("#171f33"));
    doc.text(String(n), legendLeft + legendW, ly, { align: "right" });
    ly += 5.4;
  });

  // Notes below the quantities, kept inside the page.
  ly += 2;
  doc.setFontSize(6.5);
  doc.setTextColor(...rgbHex("#6b7280"));
  const notes = [
    "Símbolos: círculo com cruz = luz; duas marcas = tomada;",
    "losango = interruptor; quadrado = equipamento; QD = quadro.",
    "Percursos esquematizados, sem cota definitiva.",
    "ESTUDO PRELIMINAR — NÃO EXECUTAR DIRETAMENTE.",
  ];
  notes.forEach((line) => {
    doc.splitTextToSize(line, legendW).forEach((t) => {
      if (ly < pageH - 14) { doc.text(t, legendLeft, ly); ly += 3.6; }
    });
  });
  doc.setFont("helvetica", "normal");

  const planToPdf = (x, y) => {
    // Map plan pixels into the rectangle where the plan image is placed.
    const px = imgX + (x / planWidth) * imageW;
    const py = imgY + (y / planHeight) * imageH;
    return {
      x: Math.min(Math.max(px, imgX), imgX + imageW),
      y: Math.min(Math.max(py, imgY), imgY + imageH),
    };
  };

  // jsPDF accepts floating-point coordinates; only non-finite values are invalid.
  const finite = (n) => (Number.isFinite(n) ? n : null);
  const rgb = (hex) => {
    const h = String(hex || "").replace("#", "");
    const pair = (s) => parseInt(s, 16);
    if (h.length === 6) return [pair(h.slice(0, 2)), pair(h.slice(2, 4)), pair(h.slice(4, 6))];
    if (h.length === 3) return [pair(h[0] + h[0]), pair(h[1] + h[1]), pair(h[2] + h[2])];
    return [32, 43, 40];
  };
  const stroke = (hex) => { const [r, g, b] = rgb(hex); doc.setDrawColor(r, g, b); };
  const fill = (hex) => { const [r, g, b] = rgb(hex); doc.setFillColor(r, g, b); };

  // Symbol sizes in mm, scaled to the plan but with a legible minimum.
  const symbolR = Math.max(1.6, 17 * ratio);
  const symbolHalf = Math.max(1.9, 19 * ratio);
  const symbolSz = Math.max(2.6, 32 * ratio);
  const drawSize = 5;

  // Draw the background plan image first
  doc.addImage(background, "JPEG", imgX, imgY, imageW, imageH, undefined, "FAST");

  // Cable routes first, so the symbols sit on top of them.
  doc.setLineDash([2, 1.5], 0);
  doc.setLineWidth(0.6);
  doc.setLineCap("round");
  doc.setLineJoin("round");
  state.routes.forEach((r) => {
    if (!isRouteVisible(r.type)) return;
    stroke(color(r.type));
    // Route vertices are stored as [x, y] arrays in the project JSON.
    const vertex = (v) => ({ x: Array.isArray(v) ? v[0] : v.x, y: Array.isArray(v) ? v[1] : v.y });
    for (let i = 1; i < r.points.length; i++) {
      const va = vertex(r.points[i - 1]), vb = vertex(r.points[i]);
      const a = planToPdf(va.x, va.y);
      const b = planToPdf(vb.x, vb.y);
      const x1 = finite(a.x), y1 = finite(a.y), x2 = finite(b.x), y2 = finite(b.y);
      if (x1 !== null && y1 !== null && x2 !== null && y2 !== null) {
        doc.line(x1, y1, x2, y2);
      }
    }
  });
  doc.setLineDash([], 0);
  doc.setLineCap("butt");
  doc.setLineJoin("miter");

  state.points.forEach((p) => {
    if (!isPointVisible(p)) return;
    const { x: pdfX, y: pdfY } = planToPdf(p.x, p.y);
    const base = pointBase(p.type);
    const col = color(p.type);
    if (finite(pdfX) === null || finite(pdfY) === null) return;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(drawSize);

    if (base === "light") {
      fill("#ffffff"); stroke(col); doc.setLineWidth(0.5);
      doc.circle(pdfX, pdfY, symbolR, "FD");
      const c = symbolR * 0.6;
      doc.setLineWidth(0.45);
      doc.line(pdfX - c, pdfY - c, pdfX + c, pdfY + c);
      doc.line(pdfX + c, pdfY - c, pdfX - c, pdfY + c);
    } else if (base === "socket") {
      fill("#ffffff"); stroke(col); doc.setLineWidth(0.5);
      if (p.type === "socket-double") {
        const d = symbolR * 0.55, r = symbolR * 0.7;
        doc.circle(pdfX - d, pdfY, r, "FD");
        doc.circle(pdfX + d, pdfY, r, "FD");
        const c = r * 0.3, len = r * 0.75;
        doc.setLineWidth(0.4);
        [pdfX - d, pdfX + d].forEach((cx) => {
          doc.line(cx - c, pdfY - len, cx - c, pdfY + len);
          doc.line(cx + c, pdfY - len, cx + c, pdfY + len);
        });
      } else {
        doc.circle(pdfX, pdfY, symbolR, "FD");
        const c = symbolR * 0.3, len = symbolR * 0.75;
        doc.setLineWidth(0.45);
        doc.line(pdfX - c, pdfY - len, pdfX - c, pdfY + len);
        doc.line(pdfX + c, pdfY - len, pdfX + c, pdfY + len);
      }
    } else if (base === "switch") {
      const h = symbolHalf;
      fill("#ffffff"); stroke(col); doc.setLineWidth(0.5);
      doc.line(pdfX, pdfY - h, pdfX + h, pdfY);
      doc.line(pdfX + h, pdfY, pdfX, pdfY + h);
      doc.line(pdfX, pdfY + h, pdfX - h, pdfY);
      doc.line(pdfX - h, pdfY, pdfX, pdfY - h);
      stroke(col); doc.setTextColor(...rgb(col));
      const gang = p.type === "switch-double" ? "2" : p.type === "switch-triple" ? "3" : "";
      doc.text("S" + gang, pdfX, pdfY + drawSize * 0.35, { align: "center" });
    } else if (p.type === "panel") {
      const sz = symbolSz;
      fill("#bb3f39"); stroke("#ffffff"); doc.setLineWidth(0.4);
      doc.rect(pdfX - sz / 2, pdfY - sz / 2, sz, sz, "FD");
      doc.setTextColor(255, 255, 255);
      doc.text("QD", pdfX, pdfY + drawSize * 0.35, { align: "center" });
    } else if (p.type === "data") {
      const sz = symbolSz;
      fill("#8757c6"); stroke("#ffffff"); doc.setLineWidth(0.4);
      doc.rect(pdfX - sz / 2, pdfY - sz / 2, sz, sz, "FD");
      doc.setTextColor(255, 255, 255);
      doc.text("D", pdfX, pdfY + drawSize * 0.35, { align: "center" });
    } else {
      const sz = symbolSz;
      fill(col); stroke("#ffffff"); doc.setLineWidth(0.4);
      doc.rect(pdfX - sz / 2, pdfY - sz / 2, sz, sz, "FD");
      const label = EQUIPMENT_META[p.type]?.label || p.type;
      doc.setTextColor(255, 255, 255);
      doc.text(label.slice(0, 3).toUpperCase(), pdfX, pdfY + drawSize * 0.35, { align: "center" });
    }
    doc.setFontSize(drawSize - 1);
    doc.setTextColor(...rgb(col));
    doc.text(p.id, pdfX + symbolSz * 0.75, pdfY - symbolSz * 0.5);
  });

  doc.setFont("helvetica", "normal");

  doc.setFontSize(6.5);
  doc.setTextColor(107, 114, 128);
  doc.text("Desenho sobre imagem rasterizada; símbolos e percursos são aproximações para revisão.", 18, pageH - 12);
  doc.text(currentImageName, pageW - 18, pageH - 12, { align: "right" });

  const filename = ProjectStore.projectFilenameForImage(currentImageName).replace(/\.json$/i, ".pdf");
  try {
    doc.save(filename);
    showToast(`PDF descarregado: ${filename}`);
  } catch (err) {
    showToast(`Erro ao guardar PDF: ${err.message}`);
  }
}



  exportPdfBtn.addEventListener("click", () => {
    if (!currentImageName) { showToast("Abre um projeto antes de exportar o PDF."); return; }
    const counts = drawingCounts();
    pdfText.textContent = `Gerar o PDF com ${counts.points.length} pontos, ${counts.routes.length} percursos e ${counts.equipment} equipamentos no desenho?`;
    pdfDialog.showModal();
    pdfDialog.addEventListener("close", () => {
      if (pdfDialog.returnValue !== "download") return;
      generatePdf().catch((error) => {
        console.error(error);
        showToast(error.message || "Não foi possível gerar o PDF.");
      });
    }, { once: true });
  });

  const imageDialog = document.getElementById("imageDialog");
  const imageChoice = document.getElementById("imageChoice");
  function isImageFile(name) {
    return /\.(avif|bmp|gif|jpe?g|png|svg|webp)$/i.test(name);
  }
  function setProjectControlsEnabled(enabled) {
    document.getElementById("saveBtn").disabled = !enabled;
    document.getElementById("exportPdfBtn").disabled = !enabled;
    document.querySelectorAll(".tool, #undoBtn, #clearRouteBtn, #finishRouteBtn, #zoomIn, #zoomOut, #zoomFit").forEach((button) => {
      button.disabled = !enabled;
    });
  }
  async function projectDataFromImage(imageFile, files) {
    if (/\.png$/i.test(imageFile.name)) {
      const embedded = ProjectStore.extractProjectMetadata(new Uint8Array(await imageFile.arrayBuffer()));
      if (embedded) return { state: ProjectStore.parseProject(embedded), source: "embedded" };
    }
    const legacyFile = ProjectStore.findMatchingProjectFile(imageFile.name, files);
    if (legacyFile) {
      return { state: ProjectStore.parseProject(await legacyFile.text()), source: "legacy-json" };
    }
    return { state: ProjectStore.emptyState(), source: null };
  }
  async function loadImageProject(imageFile, files) {
    if (hasUnsavedChanges && !window.confirm("Há alterações por guardar. Queres descartá-las e abrir outro projecto?")) return;
    let loadedProject;
    try {
      loadedProject = await projectDataFromImage(imageFile, files);
    } catch (error) {
      console.error(error);
      showToast("Não foi possível ler os dados incorporados; o projecto actual foi mantido.");
      return;
    }
    if (currentImageUrl) URL.revokeObjectURL(currentImageUrl);
    currentImageName = imageFile.name;
    state = loadedProject.state;
    selectedId = null;
    selectedRouteId = null;
    draft = [];
    updateRouteActions();
    currentImageUrl = URL.createObjectURL(imageFile);
    baseImage.setAttribute("href", currentImageUrl);
    try {
      const dimensions = await new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve([image.naturalWidth, image.naturalHeight]);
        image.onerror = reject;
        image.src = currentImageUrl;
      });
      [planWidth, planHeight] = dimensions;
    } catch {
      showToast("A imagem não pôde ser carregada.");
      return;
    }
    svg.setAttribute("viewBox", `0 0 ${planWidth} ${planHeight}`);
    baseImage.setAttribute("width", planWidth);
    baseImage.setAttribute("height", planHeight);
    document.getElementById("hitArea").setAttribute("width", planWidth);
    document.getElementById("hitArea").setAttribute("height", planHeight);
    document.getElementById("projectTitle").textContent = currentImageName;
    const sourceMessage = loadedProject.source === "embedded"
      ? "Dados incorporados nesta imagem"
      : loadedProject.source === "legacy-json"
        ? `Dados importados de ${ProjectStore.projectFilenameForImage(currentImageName)}`
        : `Imagem aberta sem o JSON correspondente (${ProjectStore.projectFilenameForImage(currentImageName)})`;
    document.getElementById("projectSubtitle").textContent = sourceMessage;
    drawing.hidden = false;
    emptyProject.hidden = true;
    setProjectControlsEnabled(true);
    render();
    setZoom(100);
    markSaved();
    showToast(loadedProject.source
      ? sourceMessage
      : `Abra novamente selecionando a imagem e o ficheiro ${ProjectStore.projectFilenameForImage(currentImageName)} em conjunto.`);
  }
  function chooseImageFromList(images, directory, files) {
    imageChoice.replaceChildren();
    images.forEach((file, index) => {
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = file.name;
      imageChoice.append(option);
    });
    imageDialog.showModal();
    imageDialog.addEventListener("close", () => {
      if (imageDialog.returnValue !== "open") return;
      loadImageProject(images[Number(imageChoice.value)], directory, files);
    }, { once: true });
  }
  const projectFileInput = document.getElementById("projectFileInput");
  document.getElementById("openProjectBtn").addEventListener("click", () => {
    projectFileInput.value = "";
    projectFileInput.click();
  });
  document.getElementById("emptyOpenBtn").addEventListener("click", () => {
    projectFileInput.value = "";
    projectFileInput.click();
  });
  projectFileInput.addEventListener("change", () => {
    const selectedFiles = [...projectFileInput.files];
    const images = selectedFiles.filter((file) => isImageFile(file.name));
    if (!images.length) {
      showToast("Selecciona a imagem da planta e o respetivo JSON correspondente.");
      return;
    }
    const files = new Map(selectedFiles.map((file) => [file.name, file]));
    if (images.length === 1) loadImageProject(images[0], files);
    else chooseImageFromList(images, null, files);
  });
  setProjectControlsEnabled(false);


  function toastSeverity(msg) {
    if (/erro|não foi possível|falha|inválid/i.test(msg)) return "toast-error";
    if (/aviso|começa|marca pelo menos|selecciona|seleciona/i.test(msg)) return "toast-warn";
    if (/descarregado|criado|guardado|concluído/i.test(msg)) return "toast-ok";
    return "";
  }
  function clearToastClasses() {
    toast.classList.remove("toast-error", "toast-warn", "toast-ok");
  }
  function showToast(msg) {
    clearToastClasses();
    toast.classList.add(toastSeverity(msg));
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 1900);
  }
  // Longer notice with a visible 5-second countdown (used for the cable-start rule).
  function showCountdownToast(msg, seconds = 5) {
    let left = seconds;
    clearTimeout(toast._timer);
    clearInterval(toast._interval);
    clearToastClasses();
    toast.classList.add("toast-warn");
    const paint = () => {
      toast.innerHTML = "";
      const text = document.createElement("span");
      text.textContent = msg;
      const count = document.createElement("span");
      count.className = "toast-count";
      count.textContent = String(left);
      toast.append(text, count);
    };
    paint();
    toast.classList.add("show");
    toast._interval = setInterval(() => {
      left -= 1;
      if (left <= 0) {
        clearInterval(toast._interval);
        toast.classList.remove("show");
      } else paint();
    }, 1000);
    toast._timer = setTimeout(() => {
      clearInterval(toast._interval);
      toast.classList.remove("show");
    }, seconds * 1000);
  }
  function fitPlan() {
    const viewport = document.getElementById("viewport");
    const availableW = Math.max(240, viewport.clientWidth - 28);
    const availableH = Math.max(180, viewport.clientHeight - 28);
    const fitW = Math.min(availableW, availableH * (planWidth / planHeight));
    drawing.style.width = `${(fitW * zoom) / 100}px`;
  }
  function setZoom(z) {
    zoom = Math.max(70, Math.min(180, z));
    fitPlan();
    document.getElementById("zoomValue").textContent = zoom + "%";
    document.getElementById("zoomStatus").textContent = zoom + "%";
  }
  window.addEventListener("resize", fitPlan);
  document
    .getElementById("zoomIn")
    .addEventListener("click", () => setZoom(zoom + 10));
  document
    .getElementById("zoomOut")
    .addEventListener("click", () => setZoom(zoom - 10));
  document
    .getElementById("zoomFit")
    .addEventListener("click", () => setZoom(100));
  render();
  setTool("select");
  requestAnimationFrame(fitPlan);
})();
