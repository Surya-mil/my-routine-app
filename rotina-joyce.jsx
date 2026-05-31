import { useState, useEffect } from "react";

const days = ["SEG", "TER", "QUA", "QUI", "SEX"];
const daysFull = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];

const categories = {
  kids:    { label: "Filhos",      color: "#F4845F", bg: "#FEF0EB" },
  health:  { label: "Saúde",       color: "#4CAF82", bg: "#EBF7F1" },
  home:    { label: "Casa",         color: "#7B68EE", bg: "#F0EEFE" },
  food:    { label: "Alimentação",  color: "#F0A500", bg: "#FEF6E4" },
  self:    { label: "Eu",           color: "#E91E8C", bg: "#FCE4F3" },
  routine: { label: "Rotina",       color: "#2196C4", bg: "#E3F4FB" },
};

const iconOptions = ["🍳","🚗","☕","🧹","⭐","🏋️","🛵","🎾","🏊","🍽️","📝","👕","🏠","🛒","🍓","📚","😴","🏃","💊","🐕","📞","✂️","🛁","🎵","📖","🌿","💆","🧘","🎨"];

const initialSchedule = {
  SEG: [
    { time: "06:15", label: "Café + lanche das crianças",      cat: "kids",    icon: "🍳" },
    { time: "07:00", label: "Levar na escola",                  cat: "kids",    icon: "🚗" },
    { time: "08:00", label: "Café do casal",                    cat: "food",    icon: "☕" },
    { time: "08:30", label: "Faxina — aspirar, organizar, lixo", cat: "home",  icon: "🧹" },
    { time: "10:00", label: "3 Prioridades do Dia",             cat: "routine", icon: "⭐" },
    { time: "11:00", label: "Academia",                         cat: "health",  icon: "🏋️", duration: "1h30" },
    { time: "11:30", label: "Pedir almoço",                     cat: "food",    icon: "🛵" },
    { time: "12:15", label: "Buscar os filhos — escola",        cat: "kids",    icon: "🚗" },
    { time: "13:30", label: "Zac — Tênis Itamirim",             cat: "kids",    icon: "🎾" },
    { time: "15:00", label: "Mia — Natação CPH",                cat: "kids",    icon: "🏊" },
    { time: "18:00", label: "Preparar jantar",                  cat: "food",    icon: "🍽️" },
    { time: "21:00", label: "Revisão do dia",                   cat: "routine", icon: "📝" },
  ],
  TER: [
    { time: "06:15", label: "Café + lanche das crianças",      cat: "kids",    icon: "🍳" },
    { time: "07:00", label: "Levar na escola",                  cat: "kids",    icon: "🚗" },
    { time: "07:30", label: "Café do casal",                    cat: "food",    icon: "☕" },
    { time: "08:00", label: "3 Prioridades do Dia",             cat: "routine", icon: "⭐" },
    { time: "08:30", label: "Lavar e guardar roupas",           cat: "home",    icon: "👕" },
    { time: "09:30", label: "Sai para o tênis",                 cat: "health",  icon: "🚗" },
    { time: "10:00", label: "Tênis",                            cat: "health",  icon: "🎾", duration: "1h30" },
    { time: "11:30", label: "Pedir almoço",                     cat: "food",    icon: "🛵" },
    { time: "13:30", label: "Descanso do almoço",               cat: "self",    icon: "😴" },
    { time: "14:00", label: "Buscar os filhos — escola",        cat: "kids",    icon: "🚗" },
    { time: "15:00", label: "Mia — Kumon",                      cat: "kids",    icon: "📚" },
    { time: "18:00", label: "Preparar jantar",                  cat: "food",    icon: "🍽️" },
    { time: "21:00", label: "Revisão do dia",                   cat: "routine", icon: "📝" },
  ],
  QUA: [
    { time: "06:15", label: "Café + lanche das crianças",      cat: "kids",    icon: "🍳" },
    { time: "07:00", label: "Levar na escola",                  cat: "kids",    icon: "🚗" },
    { time: "07:30", label: "Café do casal",                    cat: "food",    icon: "☕" },
    { time: "08:00", label: "3 Prioridades do Dia",             cat: "routine", icon: "⭐" },
    { time: "09:00", label: "Academia",                         cat: "health",  icon: "🏋️", duration: "1h30" },
    { time: "10:30", label: "Organizar a casa",                 cat: "home",    icon: "🏠" },
    { time: "11:30", label: "Pedir almoço",                     cat: "food",    icon: "🛵" },
    { time: "12:15", label: "Buscar os filhos — escola",        cat: "kids",    icon: "🚗" },
    { time: "13:30", label: "Zac — Tênis Itamirim",             cat: "kids",    icon: "🎾" },
    { time: "14:30", label: "Mercado",                          cat: "home",    icon: "🛒" },
    { time: "18:00", label: "Preparar jantar",                  cat: "food",    icon: "🍽️" },
    { time: "21:00", label: "Revisão do dia",                   cat: "routine", icon: "📝" },
  ],
  QUI: [
    { time: "06:15", label: "Café + lanche das crianças",      cat: "kids",    icon: "🍳" },
    { time: "07:00", label: "Levar na escola",                  cat: "kids",    icon: "🚗" },
    { time: "07:30", label: "Café do casal",                    cat: "food",    icon: "☕" },
    { time: "08:00", label: "Lavar e guardar roupas",           cat: "home",    icon: "👕" },
    { time: "08:45", label: "Sai para o tênis",                 cat: "health",  icon: "🚗" },
    { time: "09:00", label: "Tênis",                            cat: "health",  icon: "🎾", duration: "1h30" },
    { time: "11:30", label: "Pedir almoço",                     cat: "food",    icon: "🛵" },
    { time: "13:30", label: "Descanso do almoço",               cat: "self",    icon: "😴" },
    { time: "14:00", label: "Buscar os filhos — escola",        cat: "kids",    icon: "🚗" },
    { time: "18:00", label: "Preparar jantar",                  cat: "food",    icon: "🍽️" },
    { time: "21:00", label: "Revisão do dia",                   cat: "routine", icon: "📝" },
  ],
  SEX: [
    { time: "06:15", label: "Café + lanche das crianças",      cat: "kids",    icon: "🍳" },
    { time: "07:00", label: "Levar na escola",                  cat: "kids",    icon: "🚗" },
    { time: "07:30", label: "Fruteira",                         cat: "food",    icon: "🍓" },
    { time: "08:00", label: "Café do casal",                    cat: "food",    icon: "☕" },
    { time: "08:15", label: "3 Prioridades do Dia",             cat: "routine", icon: "⭐" },
    { time: "09:30", label: "Organizar a casa",                 cat: "home",    icon: "🏠" },
    { time: "11:00", label: "Academia",                         cat: "health",  icon: "🏋️", duration: "1h30" },
    { time: "11:30", label: "Pedir almoço",                     cat: "food",    icon: "🛵" },
    { time: "12:15", label: "Buscar os filhos — escola",        cat: "kids",    icon: "🚗" },
    { time: "13:30", label: "Zac — Tênis Itamirim",             cat: "kids",    icon: "🎾" },
    { time: "14:00", label: "Mia — Kumon",                      cat: "kids",    icon: "📚" },
    { time: "18:00", label: "Preparar jantar",                  cat: "food",    icon: "🍽️" },
    { time: "21:00", label: "Revisão do dia",                   cat: "routine", icon: "📝" },
  ],
};

const insights = [
  { icon: "🔥", title: "Segunda e Sexta são seus dias mais pesados",  desc: "Academia + atividades dos filhos + rotina da casa. Evite marcar extras nesses dias.", type: "warning" },
  { icon: "✨", title: "Terça e Quinta são seus dias mais leves",     desc: "Ótimos para resolver pendências, consultas médicas ou simplesmente respirar.", type: "tip" },
  { icon: "⚡", title: "Seu bloco de ouro: manhã pós-escola",         desc: "Das 8h às 11h você está no pico de energia e sem interrupções. Proteja esse tempo.", type: "gold" },
  { icon: "😴", title: "Descanso do almoço não é frescura",           desc: "Com rotina tão intensa, 20 min deitada evita o colapso de energia no final da tarde.", type: "tip" },
  { icon: "🎯", title: "Método das 3 Prioridades",                    desc: "Toda manhã, escolha só 3 tarefas essenciais. O resto é bônus.", type: "gold" },
  { icon: "🌙", title: "Revisão noturna esvazia a cabeça",            desc: "2 minutos à noite anotando pendências do dia seguinte reduz a ansiedade e melhora o sono.", type: "tip" },
];

const emptyForm = { time: "", label: "", cat: "routine", icon: "⭐", duration: "", travelMin: "" };

function subtractMinutes(timeStr, mins) {
  const [h, m] = timeStr.split(":").map(Number);
  const total  = h * 60 + m - Number(mins);
  const norm   = ((total % 1440) + 1440) % 1440;
  const hh     = Math.floor(norm / 60).toString().padStart(2, "0");
  const mm     = (norm % 60).toString().padStart(2, "0");
  return hh + ":" + mm;
}
const insightColors = {
  warning: { bg: "#FEF3CD", border: "#F0A500", text: "#7B5500" },
  tip:     { bg: "#EBF7F1", border: "#4CAF82", text: "#1B6B3A" },
  gold:    { bg: "#FFF8E7", border: "#F4845F", text: "#8B3A00" },
};

// Storage helpers
const STORAGE_KEY   = "joyce-rotina-schedule";
const COMPLETED_KEY = "joyce-rotina-completed";
const NOTES_KEY     = "joyce-rotina-notes";

async function loadFromStorage(key, fallback) {
  try {
    const result = await window.storage.get(key);
    return result ? JSON.parse(result.value) : fallback;
  } catch { return fallback; }
}

async function saveToStorage(key, value) {
  try { await window.storage.set(key, JSON.stringify(value)); } catch {}
}

// Clear completed items older than today
function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

export default function RoutineDashboard() {
  const [activeDay, setActiveDay]           = useState("SEG");
  const [activeFilter, setActiveFilter]     = useState(null);
  const [completedItems, setCompletedItems] = useState({});
  const [view, setView]                     = useState("schedule");
  const [editMode, setEditMode]             = useState(false);
  const [scheduleData, setScheduleData]     = useState(initialSchedule);
  const [showAddForm, setShowAddForm]       = useState(false);
  const [newItem, setNewItem]               = useState(emptyForm);
  const [editingIdx, setEditingIdx]         = useState(null);
  const [showIconPicker, setShowIconPicker] = useState(false);
  const [deleteConfirm, setDeleteConfirm]   = useState(null);
  const [loading, setLoading]               = useState(true);
  const [saveStatus, setSaveStatus]         = useState(null); // "saving" | "saved" | null
  const [notesPanel, setNotesPanel]         = useState(null); // key of open note panel
  const [notes, setNotes]                   = useState({});   // { "SEG-0": "texto..." }

  // Load on mount
  useEffect(() => {
    (async () => {
      const [sched, completed, savedNotes] = await Promise.all([
        loadFromStorage(STORAGE_KEY, initialSchedule),
        loadFromStorage(COMPLETED_KEY, { _day: todayKey() }),
        loadFromStorage(NOTES_KEY, {}),
      ]);
      setScheduleData(sched || initialSchedule);
      const stored = completed || {};
      setCompletedItems(stored._day === todayKey() ? stored : { _day: todayKey() });
      setNotes(savedNotes || {});
      setLoading(false);
    })();
  }, []);

  // Auto-save schedule whenever it changes
  useEffect(() => {
    if (loading) return;
    setSaveStatus("saving");
    saveToStorage(STORAGE_KEY, scheduleData).then(() => {
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus(null), 1800);
    });
  }, [scheduleData]);

  // Auto-save completed items — always include today's key so it persists
  useEffect(() => {
    if (loading) return;
    const toSave = { ...completedItems, _day: todayKey() };
    saveToStorage(COMPLETED_KEY, toSave);
  }, [completedItems]);

  // Auto-save notes
  useEffect(() => {
    if (loading) return;
    saveToStorage(NOTES_KEY, notes);
  }, [notes]);

  const updateNote = (key, text) => {
    setNotes(prev => {
      const updated = { ...prev, [key]: text };
      saveToStorage(NOTES_KEY, updated); // save immediately too
      return updated;
    });
  };
  const hasNote    = (key) => notes[key] && notes[key].trim().length > 0;

  const sortByTime = (arr) => [...arr].sort((a, b) => a.time.localeCompare(b.time));

  const toggleItem = (key) => {
    if (editMode) return;
    if (notesPanel === key) { setNotesPanel(null); return; }
    setCompletedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const openNotes = (e, key) => {
    e.stopPropagation();
    setNotesPanel(notesPanel === key ? null : key);
  };

  const saveItem = () => {
    if (!newItem.time || !newItem.label) return;
    const updated = { ...scheduleData };
    const itemToSave = { ...newItem };

    // Build or remove auto travel event
    const travelLabel = "🚗 Sair para " + newItem.label;
    const travelTime  = newItem.travelMin && Number(newItem.travelMin) > 0
      ? subtractMinutes(newItem.time, newItem.travelMin)
      : null;

    // Remove any existing auto-travel event for this item (matched by label pattern)
    updated[activeDay] = updated[activeDay].filter(e => e.label !== travelLabel);

    if (editingIdx !== null) {
      // Find the new index after filtering
      const newIdx = updated[activeDay].findIndex((_, i) => {
        const orig = scheduleData[activeDay][editingIdx];
        return updated[activeDay][i] === orig;
      });
      // Replace by removing old and adding new
      updated[activeDay] = updated[activeDay].filter(e => e !== scheduleData[activeDay][editingIdx]);
      updated[activeDay] = sortByTime([...updated[activeDay], itemToSave]);
    } else {
      updated[activeDay] = sortByTime([...updated[activeDay], itemToSave]);
    }

    // Add travel event if set
    if (travelTime) {
      updated[activeDay] = sortByTime([...updated[activeDay], {
        time: travelTime, label: travelLabel, cat: "routine", icon: "🚗", _travel: true
      }]);
    }

    setScheduleData(updated);
    setNewItem(emptyForm);
    setShowAddForm(false);
    setEditingIdx(null);
    setShowIconPicker(false);
  };

  const deleteItem = (idx) => {
    const updated = { ...scheduleData };
    updated[activeDay] = updated[activeDay].filter((_, i) => i !== idx);
    setScheduleData(updated);
    setDeleteConfirm(null);
  };

  const startEdit = (item, idx) => {
    setNewItem({ ...item, duration: item.duration || "", travelMin: item.travelMin || "" });
    setEditingIdx(idx);
    setShowAddForm(true);
    setShowIconPicker(false);
  };

  const cancelForm = () => {
    setShowAddForm(false);
    setNewItem(emptyForm);
    setEditingIdx(null);
    setShowIconPicker(false);
  };

  const resetToDefault = async () => {
    setScheduleData(initialSchedule);
    setCompletedItems({ _day: todayKey() });
  };

  const filtered = (activeFilter && !editMode)
    ? scheduleData[activeDay].filter((i) => i.cat === activeFilter)
    : scheduleData[activeDay];

  const todayIndex = new Date().getDay();
  const dayMap     = { 1: "SEG", 2: "TER", 3: "QUA", 4: "QUI", 5: "SEX" };
  const today      = dayMap[todayIndex];

  const completedToday = Object.keys(completedItems).filter(k => k.startsWith(activeDay) && completedItems[k]).length;
  const totalToday     = scheduleData[activeDay].length;
  const pct            = totalToday ? Math.round((completedToday / totalToday) * 100) : 0;

  if (loading) return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100vh", background: "#F8F4F0", gap: 14 }}>
      <div style={{ fontSize: 36 }}>✨</div>
      <div style={{ fontSize: 15, color: "#888", fontFamily: "Georgia, serif" }}>Carregando sua rotina...</div>
      <div style={{ width: 40, height: 4, borderRadius: 4, background: "linear-gradient(90deg,#F4845F,#E91E8C)", animation: "none" }} />
    </div>
  );

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#F8F4F0", minHeight: "100vh" }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)", padding: "28px 20px 20px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -50, right: -30, width: 180, height: 180, borderRadius: "50%", background: "rgba(244,132,95,0.12)" }} />
        <div style={{ position: "absolute", bottom: -30, left: 60, width: 100, height: 100, borderRadius: "50%", background: "rgba(123,104,238,0.1)" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", marginBottom: 4 }}>Minha Rotina</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ color: "#fff", fontSize: 26, fontWeight: "bold" }}>Joyce ✨</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>Mãe · Atleta · Gestora do lar</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
              {view === "schedule" && (
                <button onClick={() => { setEditMode(!editMode); setShowAddForm(false); setDeleteConfirm(null); }} style={{
                  padding: "7px 14px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 12, fontWeight: "bold",
                  background: editMode ? "#E91E8C" : "rgba(255,255,255,0.15)", color: "#fff",
                }}>
                  {editMode ? "✓ Concluir" : "✏️ Editar"}
                </button>
              )}
              {/* Save status */}
              {saveStatus && (
                <div style={{ fontSize: 10, color: saveStatus === "saved" ? "#4CAF82" : "rgba(255,255,255,0.5)", display: "flex", alignItems: "center", gap: 4 }}>
                  {saveStatus === "saving" ? "💾 Salvando..." : "✅ Salvo"}
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
            {[
              { label: "Eventos/semana", value: Object.values(scheduleData).flat().length, icon: "📅" },
              { label: "Esporte",        value: "7h30",   icon: "🏃" },
              { label: "Filhos/semana",  value: "8 ativ.", icon: "👧🧒" },
              { label: "Tempo livre",    value: "~3h",    icon: "🌿" },
            ].map((s) => (
              <div key={s.label} style={{ background: "rgba(255,255,255,0.07)", borderRadius: 12, padding: "8px 12px", flex: "1 1 auto", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div style={{ fontSize: 16 }}>{s.icon}</div>
                <div style={{ color: "#fff", fontSize: 16, fontWeight: "bold", lineHeight: 1.2 }}>{s.value}</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9, marginTop: 1 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ display: "flex", background: "#fff", borderBottom: "1px solid #eee" }}>
        {[["schedule","📅 Agenda"],["insights","💡 Insights"],["settings","⚙️ Config"]].map(([v, label]) => (
          <button key={v} onClick={() => { setView(v); setEditMode(false); setShowAddForm(false); }} style={{
            flex: 1, padding: "13px 4px", border: "none", background: "transparent", cursor: "pointer",
            fontSize: 12, fontWeight: view === v ? "bold" : "normal",
            color: view === v ? "#F4845F" : "#888",
            borderBottom: view === v ? "2px solid #F4845F" : "2px solid transparent",
          }}>{label}</button>
        ))}
      </div>

      <div style={{ padding: "16px", maxWidth: 600, margin: "0 auto" }}>

        {/* ── AGENDA ── */}
        {view === "schedule" && (
          <>
            {editMode && (
              <div style={{ background: "rgba(233,30,140,0.06)", border: "1.5px dashed #E91E8C", borderRadius: 12, padding: "10px 14px", marginBottom: 12, fontSize: 12, color: "#C2185B", display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 16 }}>✏️</span>
                <span><strong>Modo edição ativo</strong> — Toque para editar · 🗑️ para excluir · + para adicionar</span>
              </div>
            )}

            {/* Day selector */}
            <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
              {days.map((d) => {
                const isToday  = d === today;
                const isActive = d === activeDay;
                return (
                  <button key={d} onClick={() => { setActiveDay(d); setShowAddForm(false); setDeleteConfirm(null); }} style={{
                    flex: 1, padding: "10px 2px", borderRadius: 12, border: "none", cursor: "pointer",
                    background: isActive ? "linear-gradient(135deg,#F4845F,#E91E8C)" : isToday ? "rgba(244,132,95,0.1)" : "#fff",
                    color: isActive ? "#fff" : isToday ? "#F4845F" : "#666",
                    fontWeight: isActive ? "bold" : "normal", fontSize: 11,
                    boxShadow: isActive ? "0 4px 12px rgba(244,132,95,0.35)" : "0 1px 4px rgba(0,0,0,0.05)",
                  }}>
                    <div>{d}</div>
                    {isToday && !isActive && <div style={{ width: 3, height: 3, borderRadius: "50%", background: "#F4845F", margin: "2px auto 0" }} />}
                  </button>
                );
              })}
            </div>

            {/* Progress */}
            {!editMode && (
              <div style={{ background: "#fff", borderRadius: 14, padding: "12px 14px", marginBottom: 14, boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: "#666" }}>Progresso de hoje</span>
                  <span style={{ fontSize: 12, fontWeight: "bold", color: "#F4845F" }}>{completedToday}/{totalToday} · {pct}%</span>
                </div>
                <div style={{ background: "#f0f0f0", borderRadius: 6, height: 7, overflow: "hidden" }}>
                  <div style={{ width: `${pct}%`, height: "100%", background: "linear-gradient(90deg,#F4845F,#E91E8C)", borderRadius: 6, transition: "width 0.4s" }} />
                </div>
              </div>
            )}

            {/* Category filters */}
            {!editMode && (
              <div style={{ display: "flex", gap: 5, marginBottom: 12, flexWrap: "wrap" }}>
                <button onClick={() => setActiveFilter(null)} style={{ padding: "4px 10px", borderRadius: 20, border: "1.5px solid", borderColor: !activeFilter ? "#1a1a2e" : "#ddd", background: !activeFilter ? "#1a1a2e" : "transparent", color: !activeFilter ? "#fff" : "#888", fontSize: 10, cursor: "pointer" }}>Todos</button>
                {Object.entries(categories).map(([key, cat]) => (
                  <button key={key} onClick={() => setActiveFilter(activeFilter === key ? null : key)} style={{ padding: "4px 10px", borderRadius: 20, border: "1.5px solid", borderColor: activeFilter === key ? cat.color : "#e0e0e0", background: activeFilter === key ? cat.bg : "transparent", color: activeFilter === key ? cat.color : "#999", fontSize: 10, cursor: "pointer", fontWeight: activeFilter === key ? "bold" : "normal" }}>{cat.label}</button>
                ))}
              </div>
            )}

            {/* Items */}
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {filtered.map((item, idx) => {
                const realIdx   = scheduleData[activeDay].indexOf(item);
                const key       = `${activeDay}-${realIdx}`;
                const done      = completedItems[key];
                const cat       = categories[item.cat];
                const isDeleting = deleteConfirm === realIdx;
                return (
                  <div key={`${activeDay}-${realIdx}-${item.time}`}>
                    <div onClick={() => editMode ? startEdit(item, realIdx) : toggleItem(key)} style={{
                      display: "flex", alignItems: "center", gap: 10,
                      background: item._travel ? "#E3F4FB" : isDeleting ? "#FFF0F0" : notesPanel === key ? "#FFFBF8" : done && !editMode ? "#f5f5f5" : "#fff",
                      borderRadius: notesPanel === key ? "14px 14px 0 0" : 14,
                      padding: "11px 12px", cursor: "pointer",
                      boxShadow: editMode ? "0 2px 10px rgba(233,30,140,0.06)" : done ? "none" : "0 1px 8px rgba(0,0,0,0.05)",
                      border: editMode ? "1.5px dashed #E91E8C44" : `1.5px solid ${notesPanel === key ? "#F4845F66" : done ? "#ececec" : cat.bg}`,
                      borderBottom: notesPanel === key ? "none" : undefined,
                      opacity: done && !editMode ? 0.6 : 1, transition: "all 0.2s",
                    }}>
                      <div style={{ minWidth: 38, textAlign: "right" }}>
                        <div style={{ fontSize: 11, fontWeight: "bold", color: done && !editMode ? "#bbb" : "#1a1a2e" }}>{item.time}</div>
                        {item.duration && <div style={{ fontSize: 9, color: cat.color }}>{item.duration}</div>}
                      </div>
                      <div style={{ width: 7, height: 7, borderRadius: "50%", flexShrink: 0, background: done && !editMode ? "#ccc" : cat.color }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, color: done && !editMode ? "#aaa" : "#222", textDecoration: done && !editMode ? "line-through" : "none" }}>{item.icon} {item.label}</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                          <div style={{ display: "inline-block", padding: "1px 6px", borderRadius: 6, background: cat.bg, color: cat.color, fontSize: 9, fontWeight: "bold" }}>{cat.label}</div>
                          {hasNote(key) && <div style={{ fontSize: 9, color: "#F0A500" }}>📋 com notas</div>}
                        </div>
                      </div>
                      {editMode ? (
                        <div style={{ display: "flex", gap: 6 }}>
                          <div style={{ fontSize: 13, padding: "4px 8px", background: "#EBF7F1", borderRadius: 8, color: "#4CAF82" }}>✏️</div>
                          <div onClick={(e) => { e.stopPropagation(); setDeleteConfirm(isDeleting ? null : realIdx); }} style={{ fontSize: 13, padding: "4px 8px", background: "#FEE", borderRadius: 8, color: "#e53935" }}>🗑️</div>
                        </div>
                      ) : (
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <div onClick={(e) => openNotes(e, key)} style={{
                            fontSize: 14, padding: "3px 7px", borderRadius: 8,
                            background: notesPanel === key ? "#FEF6E4" : hasNote(key) ? "#FEF6E4" : "#f5f5f5",
                            color: hasNote(key) ? "#F0A500" : "#bbb",
                            border: `1px solid ${hasNote(key) ? "#F0A50033" : "#eee"}`,
                          }}>📋</div>
                          <div style={{ width: 20, height: 20, borderRadius: "50%", flexShrink: 0, border: `2px solid ${done ? cat.color : "#ddd"}`, background: done ? cat.color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#fff" }}>{done ? "✓" : ""}</div>
                        </div>
                      )}
                    </div>

                    {/* Notes panel */}
                    {!editMode && notesPanel === key && (
                      <div style={{ background: "#FFFBF8", borderRadius: "0 0 14px 14px", padding: "10px 12px 12px", border: "1.5px solid #F4845F66", borderTop: "1px dashed #F4845F33" }}>
                        <div style={{ fontSize: 10, color: "#F0A500", fontWeight: "bold", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>📋 Notas & Lembretes</div>
                        <textarea
                          value={notes[key] || ""}
                          onChange={(e) => updateNote(key, e.target.value)}
                          placeholder={`Adicione notas para "${item.label}"...\n\nEx: lista de compras, exames a levar, itens necessários...`}
                          style={{
                            width: "100%", minHeight: 90, padding: "9px 10px",
                            borderRadius: 10, border: "1.5px solid #F0A50033",
                            fontSize: 12, lineHeight: 1.6, color: "#444",
                            background: "#fff", resize: "vertical",
                            boxSizing: "border-box", outline: "none",
                            fontFamily: "Georgia, serif",
                          }}
                        />
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
                          <div style={{ fontSize: 10, color: "#bbb" }}>Salvo automaticamente ✅</div>
                          {notes[key] && (
                            <button onClick={() => updateNote(key, "")} style={{ fontSize: 10, color: "#e53935", background: "none", border: "none", cursor: "pointer", padding: 0 }}>Limpar</button>
                          )}
                        </div>
                      </div>
                    )}

                    {isDeleting && (
                      <div style={{ background: "#FFF0F0", borderRadius: "0 0 12px 12px", padding: "8px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: -4, border: "1.5px solid #FFCDD2", borderTop: "none" }}>
                        <span style={{ fontSize: 12, color: "#c62828" }}>Excluir este evento?</span>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button onClick={() => setDeleteConfirm(null)} style={{ padding: "4px 12px", borderRadius: 8, border: "1px solid #ccc", background: "#fff", fontSize: 11, cursor: "pointer", color: "#666" }}>Cancelar</button>
                          <button onClick={() => deleteItem(realIdx)} style={{ padding: "4px 12px", borderRadius: 8, border: "none", background: "#e53935", fontSize: 11, cursor: "pointer", color: "#fff", fontWeight: "bold" }}>Excluir</button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Add button */}
            {editMode && !showAddForm && (
              <button onClick={() => { setShowAddForm(true); setEditingIdx(null); setNewItem(emptyForm); }} style={{ width: "100%", marginTop: 12, padding: "13px", borderRadius: 14, border: "2px dashed #E91E8C66", background: "rgba(233,30,140,0.04)", color: "#E91E8C", fontSize: 14, cursor: "pointer", fontWeight: "bold" }}>
                + Adicionar evento
              </button>
            )}

            {/* Form */}
            {editMode && showAddForm && (
              <div style={{ background: "#fff", borderRadius: 16, padding: "16px", marginTop: 12, boxShadow: "0 4px 20px rgba(233,30,140,0.10)", border: "1.5px solid #F4845F44" }}>
                <div style={{ fontSize: 14, fontWeight: "bold", color: "#1a1a2e", marginBottom: 12 }}>{editingIdx !== null ? "✏️ Editar evento" : "➕ Novo evento"}</div>

                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>Ícone</div>
                  <button onClick={() => setShowIconPicker(!showIconPicker)} style={{ fontSize: 22, padding: "6px 12px", borderRadius: 10, border: "1.5px solid #eee", background: "#fafafa", cursor: "pointer" }}>{newItem.icon}</button>
                  {showIconPicker && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 8, background: "#fafafa", borderRadius: 12, padding: "10px", border: "1px solid #eee" }}>
                      {iconOptions.map((ic) => (
                        <button key={ic} onClick={() => { setNewItem({ ...newItem, icon: ic }); setShowIconPicker(false); }} style={{ fontSize: 20, padding: "4px 6px", borderRadius: 8, border: newItem.icon === ic ? "2px solid #F4845F" : "1.5px solid #eee", background: newItem.icon === ic ? "#FEF0EB" : "#fff", cursor: "pointer" }}>{ic}</button>
                      ))}
                    </div>
                  )}
                </div>

                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>Horário *</div>
                  <input type="time" value={newItem.time} onChange={(e) => setNewItem({ ...newItem, time: e.target.value })} style={{ width: "100%", padding: "9px 12px", borderRadius: 10, border: "1.5px solid #eee", fontSize: 13, boxSizing: "border-box", outline: "none" }} />
                </div>
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>Descrição *</div>
                  <input type="text" value={newItem.label} onChange={(e) => setNewItem({ ...newItem, label: e.target.value })} placeholder="Ex: Pilates, Consulta..." style={{ width: "100%", padding: "9px 12px", borderRadius: 10, border: "1.5px solid #eee", fontSize: 13, boxSizing: "border-box", outline: "none" }} />
                </div>
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>Duração (opcional)</div>
                  <input type="text" value={newItem.duration} onChange={(e) => setNewItem({ ...newItem, duration: e.target.value })} placeholder="Ex: 1h, 45min..." style={{ width: "100%", padding: "9px 12px", borderRadius: 10, border: "1.5px solid #eee", fontSize: 13, boxSizing: "border-box", outline: "none" }} />
                </div>
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>🚗 Deslocamento (minutos antes)</div>
                  <input type="number" min="0" max="120" value={newItem.travelMin} onChange={(e) => setNewItem({ ...newItem, travelMin: e.target.value })} placeholder="Ex: 15, 30, 45..." style={{ width: "100%", padding: "9px 12px", borderRadius: 10, border: "1.5px solid #eee", fontSize: 13, boxSizing: "border-box", outline: "none" }} />
                  {newItem.travelMin && Number(newItem.travelMin) > 0 && newItem.time && (
                    <div style={{ marginTop: 5, fontSize: 11, color: "#2196C4", background: "#E3F4FB", borderRadius: 8, padding: "5px 10px", display: "inline-block" }}>
                      🚗 Evento "Sair para {newItem.label || "..."}" criado às {subtractMinutes(newItem.time, newItem.travelMin)}
                    </div>
                  )}
                </div>
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 11, color: "#888", marginBottom: 6 }}>Categoria</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {Object.entries(categories).map(([key, cat]) => (
                      <button key={key} onClick={() => setNewItem({ ...newItem, cat: key })} style={{ padding: "5px 11px", borderRadius: 20, border: "1.5px solid", borderColor: newItem.cat === key ? cat.color : "#e0e0e0", background: newItem.cat === key ? cat.bg : "transparent", color: newItem.cat === key ? cat.color : "#999", fontSize: 11, cursor: "pointer", fontWeight: newItem.cat === key ? "bold" : "normal" }}>{cat.label}</button>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={cancelForm} style={{ flex: 1, padding: "11px", borderRadius: 12, border: "1.5px solid #eee", background: "#fff", fontSize: 13, cursor: "pointer", color: "#666" }}>Cancelar</button>
                  <button onClick={saveItem} style={{ flex: 2, padding: "11px", borderRadius: 12, border: "none", background: "linear-gradient(135deg,#F4845F,#E91E8C)", fontSize: 13, cursor: "pointer", color: "#fff", fontWeight: "bold" }}>{editingIdx !== null ? "Salvar alterações" : "Adicionar evento"}</button>
                </div>
              </div>
            )}
          </>
        )}

        {/* ── INSIGHTS ── */}
        {view === "insights" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
            <div style={{ fontSize: 18, fontWeight: "bold", color: "#1a1a2e", marginBottom: 2 }}>💡 Insights da sua rotina</div>
            <div style={{ fontSize: 12, color: "#aaa", marginBottom: 8 }}>Análises personalizadas para você evoluir semana a semana</div>
            {insights.map((insight, i) => {
              const c = insightColors[insight.type];
              return (
                <div key={i} style={{ background: c.bg, borderRadius: 14, padding: "14px 16px", borderLeft: `4px solid ${c.border}` }}>
                  <div style={{ fontSize: 14, fontWeight: "bold", color: c.text, marginBottom: 4 }}>{insight.icon} {insight.title}</div>
                  <div style={{ fontSize: 12, color: c.text, opacity: 0.85, lineHeight: 1.6 }}>{insight.desc}</div>
                </div>
              );
            })}
            <div style={{ background: "#fff", borderRadius: 16, padding: "16px", marginTop: 8, boxShadow: "0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize: 14, fontWeight: "bold", color: "#1a1a2e", marginBottom: 12 }}>📊 Distribuição por dia</div>
              {days.map((d) => {
                const count = scheduleData[d].length;
                const p     = (count / 13) * 100;
                const heavy = count >= 11;
                return (
                  <div key={d} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 28, fontSize: 11, color: "#666", fontWeight: "bold" }}>{d}</div>
                    <div style={{ flex: 1, background: "#f0f0f0", borderRadius: 6, height: 8, overflow: "hidden" }}>
                      <div style={{ width: `${p}%`, height: "100%", background: heavy ? "linear-gradient(90deg,#F4845F,#E91E8C)" : "linear-gradient(90deg,#4CAF82,#2196C4)", borderRadius: 6 }} />
                    </div>
                    <div style={{ width: 20, fontSize: 11, color: heavy ? "#F4845F" : "#4CAF82", fontWeight: "bold" }}>{count}</div>
                  </div>
                );
              })}
              <div style={{ fontSize: 10, color: "#bbb", marginTop: 4 }}>🔴 Dias pesados (11+) · 🟢 Dias equilibrados</div>
            </div>
          </div>
        )}

        {/* ── CONFIGURAÇÕES ── */}
        {view === "settings" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4 }}>
            <div style={{ fontSize: 18, fontWeight: "bold", color: "#1a1a2e", marginBottom: 2 }}>⚙️ Configurações</div>

            {/* Storage status */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "16px", boxShadow: "0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize: 14, fontWeight: "bold", color: "#1a1a2e", marginBottom: 8 }}>💾 Armazenamento</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "#EBF7F1", borderRadius: 12 }}>
                <div style={{ fontSize: 20 }}>✅</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: "bold", color: "#1B6B3A" }}>Memória ativa</div>
                  <div style={{ fontSize: 11, color: "#4CAF82" }}>Suas alterações são salvas automaticamente entre sessões</div>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "16px", boxShadow: "0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize: 14, fontWeight: "bold", color: "#1a1a2e", marginBottom: 10 }}>📋 Resumo da semana</div>
              {days.map((d, i) => (
                <div key={d} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: i < 4 ? "1px solid #f5f5f5" : "none" }}>
                  <span style={{ fontSize: 13, color: "#444" }}>{daysFull[i]}</span>
                  <span style={{ fontSize: 12, color: "#888" }}>{scheduleData[d].length} eventos</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, marginTop: 4, borderTop: "2px solid #f0f0f0" }}>
                <span style={{ fontSize: 13, fontWeight: "bold", color: "#1a1a2e" }}>Total</span>
                <span style={{ fontSize: 13, fontWeight: "bold", color: "#F4845F" }}>{Object.values(scheduleData).flat().length} eventos</span>
              </div>
            </div>

            {/* Reset */}
            <div style={{ background: "#fff", borderRadius: 16, padding: "16px", boxShadow: "0 1px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize: 14, fontWeight: "bold", color: "#1a1a2e", marginBottom: 4 }}>🔄 Restaurar rotina original</div>
              <div style={{ fontSize: 12, color: "#888", marginBottom: 12, lineHeight: 1.5 }}>Apaga todas as alterações e volta para a rotina inicial. Esta ação não pode ser desfeita.</div>
              <button onClick={resetToDefault} style={{ width: "100%", padding: "11px", borderRadius: 12, border: "1.5px solid #FFCDD2", background: "#FFF0F0", color: "#e53935", fontSize: 13, cursor: "pointer", fontWeight: "bold" }}>
                Restaurar rotina original
              </button>
            </div>
          </div>
        )}

        <div style={{ textAlign: "center", padding: "20px 0 8px", color: "#ccc", fontSize: 10 }}>
          Rotina Joyce · Mai 2026 · Feito com 💛
        </div>
      </div>
    </div>
  );
}
