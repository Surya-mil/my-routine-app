import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

// ── Constants ────────────────────────────────────────────────────────────────
const DAYS      = ['MON','TUE','WED','THU','FRI'];
const DAYS_FULL = ['Monday','Tuesday','Wednesday','Thursday','Friday'];

const CATEGORIES = {
  kids:    { label: 'Kids',      color: '#F4845F', bg: '#FEF0EB' },
  health:  { label: 'Health',    color: '#4CAF82', bg: '#EBF7F1' },
  home:    { label: 'Home',      color: '#7B68EE', bg: '#F0EEFE' },
  food:    { label: 'Food',      color: '#F0A500', bg: '#FEF6E4' },
  self:    { label: 'Me',        color: '#E91E8C', bg: '#FCE4F3' },
  routine: { label: 'Routine',   color: '#2196C4', bg: '#E3F4FB' },
};

const ICONS = ['🍳','🚗','☕','🧹','⭐','🏋️','🛵','🎾','🏊','🍽️','📝','👕','🏠','🛒','🍓','📚','😴','🏃','💊','🐕','📞','✂️','🛁','🎵','📖','🌿','💆','🧘','🎨','🏥','📅'];

const DEFAULT_SCHEDULE = {
  MON: [
    { time:'06:15', label:'Kids breakfast + school snack', cat:'kids',    icon:'🍳' },
    { time:'07:00', label:'Drop kids at school',           cat:'kids',    icon:'🚗' },
    { time:'08:00', label:'Couple coffee',                 cat:'food',    icon:'☕' },
    { time:'08:30', label:'House cleaning',                cat:'home',    icon:'🧹' },
    { time:'10:00', label:'3 Daily Priorities',            cat:'routine', icon:'⭐' },
    { time:'11:00', label:'Gym',                           cat:'health',  icon:'🏋️', duration:'1h30' },
    { time:'11:30', label:'Order lunch',                   cat:'food',    icon:'🛵' },
    { time:'12:15', label:'Pick up kids',                  cat:'kids',    icon:'🚗' },
    { time:'13:30', label:'Zac — Tennis Itamirim',         cat:'kids',    icon:'🎾' },
    { time:'15:00', label:'Mia — Swimming CPH',            cat:'kids',    icon:'🏊' },
    { time:'18:00', label:'Prepare dinner',                cat:'food',    icon:'🍽️' },
    { time:'21:00', label:'Daily review',                  cat:'routine', icon:'📝' },
  ],
  TUE: [
    { time:'06:15', label:'Kids breakfast + school snack', cat:'kids',    icon:'🍳' },
    { time:'07:00', label:'Drop kids at school',           cat:'kids',    icon:'🚗' },
    { time:'07:30', label:'Couple coffee',                 cat:'food',    icon:'☕' },
    { time:'08:00', label:'3 Daily Priorities',            cat:'routine', icon:'⭐' },
    { time:'08:30', label:'Laundry',                       cat:'home',    icon:'👕' },
    { time:'09:30', label:'Leave for tennis',              cat:'health',  icon:'🚗' },
    { time:'10:00', label:'Tennis',                        cat:'health',  icon:'🎾', duration:'1h30' },
    { time:'11:30', label:'Order lunch',                   cat:'food',    icon:'🛵' },
    { time:'13:30', label:'Afternoon rest',                cat:'self',    icon:'😴' },
    { time:'14:00', label:'Pick up kids',                  cat:'kids',    icon:'🚗' },
    { time:'15:00', label:'Mia — Kumon',                   cat:'kids',    icon:'📚' },
    { time:'18:00', label:'Prepare dinner',                cat:'food',    icon:'🍽️' },
    { time:'21:00', label:'Daily review',                  cat:'routine', icon:'📝' },
  ],
  WED: [
    { time:'06:15', label:'Kids breakfast + school snack', cat:'kids',    icon:'🍳' },
    { time:'07:00', label:'Drop kids at school',           cat:'kids',    icon:'🚗' },
    { time:'07:30', label:'Couple coffee',                 cat:'food',    icon:'☕' },
    { time:'08:00', label:'3 Daily Priorities',            cat:'routine', icon:'⭐' },
    { time:'09:00', label:'Gym',                           cat:'health',  icon:'🏋️', duration:'1h30' },
    { time:'10:30', label:'Tidy up house',                 cat:'home',    icon:'🏠' },
    { time:'11:30', label:'Order lunch',                   cat:'food',    icon:'🛵' },
    { time:'12:15', label:'Pick up kids',                  cat:'kids',    icon:'🚗' },
    { time:'13:30', label:'Zac — Tennis Itamirim',         cat:'kids',    icon:'🎾' },
    { time:'14:30', label:'Grocery shopping',              cat:'home',    icon:'🛒' },
    { time:'18:00', label:'Prepare dinner',                cat:'food',    icon:'🍽️' },
    { time:'21:00', label:'Daily review',                  cat:'routine', icon:'📝' },
  ],
  THU: [
    { time:'06:15', label:'Kids breakfast + school snack', cat:'kids',    icon:'🍳' },
    { time:'07:00', label:'Drop kids at school',           cat:'kids',    icon:'🚗' },
    { time:'07:30', label:'Couple coffee',                 cat:'food',    icon:'☕' },
    { time:'08:00', label:'Laundry',                       cat:'home',    icon:'👕' },
    { time:'08:45', label:'Leave for tennis',              cat:'health',  icon:'🚗' },
    { time:'09:00', label:'Tennis',                        cat:'health',  icon:'🎾', duration:'1h30' },
    { time:'11:30', label:'Order lunch',                   cat:'food',    icon:'🛵' },
    { time:'13:30', label:'Afternoon rest',                cat:'self',    icon:'😴' },
    { time:'14:00', label:'Pick up kids',                  cat:'kids',    icon:'🚗' },
    { time:'18:00', label:'Prepare dinner',                cat:'food',    icon:'🍽️' },
    { time:'21:00', label:'Daily review',                  cat:'routine', icon:'📝' },
  ],
  FRI: [
    { time:'06:15', label:'Kids breakfast + school snack', cat:'kids',    icon:'🍳' },
    { time:'07:00', label:'Drop kids at school',           cat:'kids',    icon:'🚗' },
    { time:'07:30', label:'Fruit market',                  cat:'food',    icon:'🍓' },
    { time:'08:00', label:'Couple coffee',                 cat:'food',    icon:'☕' },
    { time:'08:15', label:'3 Daily Priorities',            cat:'routine', icon:'⭐' },
    { time:'09:30', label:'Tidy up house',                 cat:'home',    icon:'🏠' },
    { time:'11:00', label:'Gym',                           cat:'health',  icon:'🏋️', duration:'1h30' },
    { time:'11:30', label:'Order lunch',                   cat:'food',    icon:'🛵' },
    { time:'12:15', label:'Pick up kids',                  cat:'kids',    icon:'🚗' },
    { time:'13:30', label:'Zac — Tennis Itamirim',         cat:'kids',    icon:'🎾' },
    { time:'14:00', label:'Mia — Kumon',                   cat:'kids',    icon:'📚' },
    { time:'18:00', label:'Prepare dinner',                cat:'food',    icon:'🍽️' },
    { time:'21:00', label:'Daily review',                  cat:'routine', icon:'📝' },
  ],
};

const INSIGHTS = [
  { icon:'🔥', title:'Monday & Friday are your heaviest days',  desc:'Gym + kids activities + house chores. Avoid scheduling extras on these days.', type:'warning' },
  { icon:'✨', title:'Tuesday & Thursday are your lightest days', desc:'Great for errands, medical appointments, or simply breathing.', type:'tip' },
  { icon:'⚡', title:'Your golden block: morning after school drop-off', desc:'8am–11am you are at peak energy with no interruptions. Guard this time.', type:'gold' },
  { icon:'😴', title:'Afternoon rest is not a luxury',           desc:'With such an intense routine, 20 min lying down prevents energy crashes in the evening.', type:'tip' },
  { icon:'🎯', title:'The 3 Priorities method',                  desc:'Every morning, pick only 3 essential tasks. The rest is a bonus.', type:'gold' },
  { icon:'🌙', title:'Evening review clears your head',          desc:'2 minutes at night writing down tomorrow\'s tasks reduces anxiety and improves sleep.', type:'tip' },
];

const INSIGHT_COLORS = {
  warning: { bg:'#FEF3CD', border:'#F0A500', text:'#7B5500' },
  tip:     { bg:'#EBF7F1', border:'#4CAF82', text:'#1B6B3A' },
  gold:    { bg:'#FFF8E7', border:'#F4845F', text:'#8B3A00' },
};

const EMPTY_FORM = { time:'', label:'', cat:'routine', icon:'⭐', duration:'', travelMin:'' };

function subtractMinutes(timeStr, mins) {
  const [h, m] = timeStr.split(':').map(Number);
  const total  = h * 60 + m - Number(mins);
  const norm   = ((total % 1440) + 1440) % 1440;
  return `${Math.floor(norm/60).toString().padStart(2,'0')}:${(norm%60).toString().padStart(2,'0')}`;
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

// ── Dashboard ────────────────────────────────────────────────────────────────
export default function Dashboard({ session }) {
  const userId = session.user.id;

  const [schedule,       setSchedule]       = useState(DEFAULT_SCHEDULE);
  const [notes,          setNotes]          = useState({});
  const [completed,      setCompleted]      = useState({});
  const [loading,        setLoading]        = useState(true);
  const [saving,         setSaving]         = useState(false);
  const [savedMsg,       setSavedMsg]       = useState(false);

  const [activeDay,      setActiveDay]      = useState('MON');
  const [activeFilter,   setActiveFilter]   = useState(null);
  const [view,           setView]           = useState('schedule');
  const [editMode,       setEditMode]       = useState(false);
  const [showAddForm,    setShowAddForm]     = useState(false);
  const [newItem,        setNewItem]        = useState(EMPTY_FORM);
  const [editingIdx,     setEditingIdx]     = useState(null);
  const [showIconPicker, setShowIconPicker] = useState(false);
  const [deleteConfirm,  setDeleteConfirm]  = useState(null);
  const [notesPanel,     setNotesPanel]     = useState(null);

  // ── Load from Supabase ──────────────────────────────────────────────────
  useEffect(() => {
    const loadData = async () => {
      // Load schedule for all days
      const { data: schedRows } = await supabase
        .from('schedules')
        .select('day, events')
        .eq('user_id', userId);

      if (schedRows && schedRows.length > 0) {
        const built = { ...DEFAULT_SCHEDULE };
        schedRows.forEach(row => { built[row.day] = row.events; });
        setSchedule(built);
      }

      // Load notes
      const { data: noteRows } = await supabase
        .from('notes')
        .select('note_key, content')
        .eq('user_id', userId);

      if (noteRows) {
        const n = {};
        noteRows.forEach(r => { n[r.note_key] = r.content; });
        setNotes(n);
      }

      // Load today's completed items
      const { data: compRows } = await supabase
        .from('completed')
        .select('item_key')
        .eq('user_id', userId)
        .eq('date_key', todayKey());

      if (compRows) {
        const c = {};
        compRows.forEach(r => { c[r.item_key] = true; });
        setCompleted(c);
      }

      setLoading(false);
    };
    loadData();
  }, [userId]);

  // ── Save schedule day to Supabase ─────────────────────────────────────
  const saveScheduleDay = useCallback(async (day, events) => {
    setSaving(true);
    await supabase.from('schedules').upsert({
      user_id: userId, day, events,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id,day' });
    setSaving(false);
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2000);
  }, [userId]);

  // ── Toggle completed ───────────────────────────────────────────────────
  const toggleItem = async (key) => {
    if (editMode) return;
    const isNowDone = !completed[key];
    setCompleted(prev => ({ ...prev, [key]: isNowDone }));
    if (isNowDone) {
      await supabase.from('completed').upsert({ user_id: userId, item_key: key, date_key: todayKey() }, { onConflict: 'user_id,item_key,date_key' });
    } else {
      await supabase.from('completed').delete().eq('user_id', userId).eq('item_key', key).eq('date_key', todayKey());
    }
  };

  // ── Update note ────────────────────────────────────────────────────────
  const updateNote = async (key, text) => {
    setNotes(prev => ({ ...prev, [key]: text }));
    await supabase.from('notes').upsert({ user_id: userId, note_key: key, content: text, updated_at: new Date().toISOString() }, { onConflict: 'user_id,note_key' });
  };

  // ── Schedule editing ───────────────────────────────────────────────────
  const sortByTime = arr => [...arr].sort((a,b) => a.time.localeCompare(b.time));

  const saveItem = async () => {
    if (!newItem.time || !newItem.label) return;
    let events = [...schedule[activeDay]];
    const travelLabel = `🚗 Leave for ${newItem.label}`;

    // Remove existing travel event for this item
    events = events.filter(e => e.label !== travelLabel);

    if (editingIdx !== null) {
      events = events.filter(e => e !== schedule[activeDay][editingIdx]);
    }
    events = sortByTime([...events, { ...newItem }]);

    // Add travel event if set
    if (newItem.travelMin && Number(newItem.travelMin) > 0) {
      events = sortByTime([...events, {
        time: subtractMinutes(newItem.time, newItem.travelMin),
        label: travelLabel, cat: 'routine', icon: '🚗', _travel: true,
      }]);
    }

    const updated = { ...schedule, [activeDay]: events };
    setSchedule(updated);
    await saveScheduleDay(activeDay, events);
    setNewItem(EMPTY_FORM);
    setShowAddForm(false);
    setEditingIdx(null);
    setShowIconPicker(false);
  };

  const deleteItem = async (idx) => {
    const events = schedule[activeDay].filter((_,i) => i !== idx);
    const updated = { ...schedule, [activeDay]: events };
    setSchedule(updated);
    await saveScheduleDay(activeDay, events);
    setDeleteConfirm(null);
  };

  const startEdit = (item, idx) => {
    setNewItem({ ...item, duration: item.duration||'', travelMin: item.travelMin||'' });
    setEditingIdx(idx);
    setShowAddForm(true);
    setShowIconPicker(false);
  };

  const cancelForm = () => {
    setShowAddForm(false);
    setNewItem(EMPTY_FORM);
    setEditingIdx(null);
    setShowIconPicker(false);
  };

  const handleSignOut = () => supabase.auth.signOut();

  // ── Derived ────────────────────────────────────────────────────────────
  const filtered = (activeFilter && !editMode)
    ? schedule[activeDay].filter(i => i.cat === activeFilter)
    : schedule[activeDay];

  const todayDayIndex = new Date().getDay();
  const dayMap = { 1:'MON', 2:'TUE', 3:'WED', 4:'THU', 5:'FRI' };
  const today  = dayMap[todayDayIndex];

  const completedToday = Object.keys(completed).filter(k => k.startsWith(activeDay) && completed[k]).length;
  const totalToday     = schedule[activeDay].length;
  const pct            = totalToday ? Math.round((completedToday/totalToday)*100) : 0;

  const userName = session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'You';

  // ── Loading screen ─────────────────────────────────────────────────────
  if (loading) return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'100vh', background:'#F8F4F0', fontFamily:'Georgia,serif', gap:14 }}>
      <div style={{ fontSize:36 }}>✨</div>
      <div style={{ fontSize:15, color:'#888' }}>Loading your routine...</div>
    </div>
  );

  // ── Render ─────────────────────────────────────────────────────────────
  return (
    <div style={{ fontFamily:'Georgia,serif', background:'#F8F4F0', minHeight:'100vh' }}>

      {/* Header */}
      <div style={{ background:'linear-gradient(135deg,#1a1a2e 0%,#16213e 60%,#0f3460 100%)', padding:'28px 20px 20px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:-50, right:-30, width:180, height:180, borderRadius:'50%', background:'rgba(244,132,95,0.12)' }} />
        <div style={{ position:'relative', zIndex:1 }}>
          <div style={{ color:'rgba(255,255,255,0.4)', fontSize:11, letterSpacing:3, textTransform:'uppercase', marginBottom:4 }}>My Routine</div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
            <div>
              <div style={{ color:'#fff', fontSize:24, fontWeight:'bold' }}>{userName} ✨</div>
              <div style={{ color:'rgba(255,255,255,0.5)', fontSize:12 }}>Mom · Athlete · Home manager</div>
            </div>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:6 }}>
              {view === 'schedule' && (
                <button onClick={() => { setEditMode(!editMode); setShowAddForm(false); setDeleteConfirm(null); }} style={{ padding:'7px 14px', borderRadius:20, border:'none', cursor:'pointer', fontSize:12, fontWeight:'bold', background: editMode ? '#E91E8C' : 'rgba(255,255,255,0.15)', color:'#fff' }}>
                  {editMode ? '✓ Done' : '✏️ Edit'}
                </button>
              )}
              {(saving || savedMsg) && (
                <div style={{ fontSize:10, color: savedMsg ? '#4CAF82' : 'rgba(255,255,255,0.5)' }}>
                  {saving ? '💾 Saving...' : '✅ Saved'}
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginTop:16 }}>
            {[
              { label:'Events/week', value: Object.values(schedule).flat().length, icon:'📅' },
              { label:'Sport',       value:'7h30',     icon:'🏃' },
              { label:'Kids/week',   value:'8 activ.', icon:'👧🧒' },
              { label:'Free time',   value:'~3h',      icon:'🌿' },
            ].map(s => (
              <div key={s.label} style={{ background:'rgba(255,255,255,0.07)', borderRadius:12, padding:'8px 12px', flex:'1 1 auto', border:'1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize:16 }}>{s.icon}</div>
                <div style={{ color:'#fff', fontSize:16, fontWeight:'bold', lineHeight:1.2 }}>{s.value}</div>
                <div style={{ color:'rgba(255,255,255,0.4)', fontSize:9, marginTop:1 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ display:'flex', background:'#fff', borderBottom:'1px solid #eee' }}>
        {[['schedule','📅 Schedule'],['insights','💡 Insights'],['settings','⚙️ Settings']].map(([v,label]) => (
          <button key={v} onClick={() => { setView(v); setEditMode(false); setShowAddForm(false); }} style={{ flex:1, padding:'13px 4px', border:'none', background:'transparent', cursor:'pointer', fontSize:12, fontWeight: view===v ? 'bold' : 'normal', color: view===v ? '#F4845F' : '#888', borderBottom: view===v ? '2px solid #F4845F' : '2px solid transparent' }}>{label}</button>
        ))}
      </div>

      <div style={{ padding:'16px', maxWidth:600, margin:'0 auto' }}>

        {/* ── SCHEDULE ── */}
        {view === 'schedule' && (
          <>
            {editMode && (
              <div style={{ background:'rgba(233,30,140,0.06)', border:'1.5px dashed #E91E8C', borderRadius:12, padding:'10px 14px', marginBottom:12, fontSize:12, color:'#C2185B', display:'flex', alignItems:'center', gap:8 }}>
                <span style={{ fontSize:16 }}>✏️</span>
                <span><strong>Edit mode on</strong> — Tap to edit · 🗑️ to delete · + to add</span>
              </div>
            )}

            {/* Day selector */}
            <div style={{ display:'flex', gap:6, marginBottom:14 }}>
              {DAYS.map(d => {
                const isToday  = d === today;
                const isActive = d === activeDay;
                return (
                  <button key={d} onClick={() => { setActiveDay(d); setShowAddForm(false); setDeleteConfirm(null); setNotesPanel(null); }} style={{ flex:1, padding:'10px 2px', borderRadius:12, border:'none', cursor:'pointer', background: isActive ? 'linear-gradient(135deg,#F4845F,#E91E8C)' : isToday ? 'rgba(244,132,95,0.1)' : '#fff', color: isActive ? '#fff' : isToday ? '#F4845F' : '#666', fontWeight: isActive ? 'bold' : 'normal', fontSize:11, boxShadow: isActive ? '0 4px 12px rgba(244,132,95,0.35)' : '0 1px 4px rgba(0,0,0,0.05)' }}>
                    <div>{d}</div>
                    {isToday && !isActive && <div style={{ width:3, height:3, borderRadius:'50%', background:'#F4845F', margin:'2px auto 0' }} />}
                  </button>
                );
              })}
            </div>

            {/* Progress */}
            {!editMode && (
              <div style={{ background:'#fff', borderRadius:14, padding:'12px 14px', marginBottom:14, boxShadow:'0 1px 6px rgba(0,0,0,0.05)' }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                  <span style={{ fontSize:12, color:'#666' }}>Today's progress</span>
                  <span style={{ fontSize:12, fontWeight:'bold', color:'#F4845F' }}>{completedToday}/{totalToday} · {pct}%</span>
                </div>
                <div style={{ background:'#f0f0f0', borderRadius:6, height:7, overflow:'hidden' }}>
                  <div style={{ width:`${pct}%`, height:'100%', background:'linear-gradient(90deg,#F4845F,#E91E8C)', borderRadius:6, transition:'width 0.4s' }} />
                </div>
              </div>
            )}

            {/* Filters */}
            {!editMode && (
              <div style={{ display:'flex', gap:5, marginBottom:12, flexWrap:'wrap' }}>
                <button onClick={() => setActiveFilter(null)} style={{ padding:'4px 10px', borderRadius:20, border:'1.5px solid', borderColor: !activeFilter ? '#1a1a2e' : '#ddd', background: !activeFilter ? '#1a1a2e' : 'transparent', color: !activeFilter ? '#fff' : '#888', fontSize:10, cursor:'pointer' }}>All</button>
                {Object.entries(CATEGORIES).map(([key,cat]) => (
                  <button key={key} onClick={() => setActiveFilter(activeFilter===key ? null : key)} style={{ padding:'4px 10px', borderRadius:20, border:'1.5px solid', borderColor: activeFilter===key ? cat.color : '#e0e0e0', background: activeFilter===key ? cat.bg : 'transparent', color: activeFilter===key ? cat.color : '#999', fontSize:10, cursor:'pointer', fontWeight: activeFilter===key ? 'bold' : 'normal' }}>{cat.label}</button>
                ))}
              </div>
            )}

            {/* Items */}
            <div style={{ display:'flex', flexDirection:'column', gap:7 }}>
              {filtered.map((item) => {
                const realIdx    = schedule[activeDay].indexOf(item);
                const key        = `${activeDay}-${realIdx}`;
                const done       = completed[key];
                const cat        = CATEGORIES[item.cat] || CATEGORIES.routine;
                const isDeleting = deleteConfirm === realIdx;
                const noteText   = notes[key] || '';
                const hasNote    = noteText.trim().length > 0;
                const noteOpen   = notesPanel === key;

                return (
                  <div key={key}>
                    <div onClick={() => editMode ? startEdit(item, realIdx) : toggleItem(key)} style={{ display:'flex', alignItems:'center', gap:10, background: item._travel ? '#E3F4FB' : isDeleting ? '#FFF0F0' : noteOpen ? '#FFFBF8' : done && !editMode ? '#f5f5f5' : '#fff', borderRadius: noteOpen ? '14px 14px 0 0' : 14, padding:'11px 12px', cursor:'pointer', boxShadow: editMode ? '0 2px 10px rgba(233,30,140,0.06)' : done ? 'none' : '0 1px 8px rgba(0,0,0,0.05)', border: editMode ? '1.5px dashed #E91E8C44' : `1.5px solid ${done ? '#ececec' : cat.bg}`, opacity: done && !editMode ? 0.6 : 1, transition:'all 0.2s' }}>
                      <div style={{ minWidth:38, textAlign:'right' }}>
                        <div style={{ fontSize:11, fontWeight:'bold', color: done && !editMode ? '#bbb' : '#1a1a2e' }}>{item.time}</div>
                        {item.duration && <div style={{ fontSize:9, color:cat.color }}>{item.duration}</div>}
                      </div>
                      <div style={{ width:7, height:7, borderRadius:'50%', flexShrink:0, background: done && !editMode ? '#ccc' : cat.color }} />
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:13, color: done && !editMode ? '#aaa' : '#222', textDecoration: done && !editMode ? 'line-through' : 'none' }}>{item.icon} {item.label}</div>
                        <div style={{ display:'flex', alignItems:'center', gap:5, marginTop:2 }}>
                          <div style={{ display:'inline-block', padding:'1px 6px', borderRadius:6, background:cat.bg, color:cat.color, fontSize:9, fontWeight:'bold' }}>{cat.label}</div>
                          {hasNote && !editMode && <div style={{ fontSize:9, color:'#F0A500' }}>📋 has notes</div>}
                        </div>
                      </div>
                      {editMode ? (
                        <div style={{ display:'flex', gap:6 }}>
                          <div style={{ fontSize:13, padding:'4px 8px', background:'#EBF7F1', borderRadius:8, color:'#4CAF82' }}>✏️</div>
                          <div onClick={e => { e.stopPropagation(); setDeleteConfirm(isDeleting ? null : realIdx); }} style={{ fontSize:13, padding:'4px 8px', background:'#FEE', borderRadius:8, color:'#e53935' }}>🗑️</div>
                        </div>
                      ) : (
                        <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                          <div onClick={e => { e.stopPropagation(); setNotesPanel(noteOpen ? null : key); }} style={{ fontSize:16, padding:'2px 4px', opacity: hasNote ? 1 : 0.35, cursor:'pointer' }}>📋</div>
                          <div style={{ width:20, height:20, borderRadius:'50%', flexShrink:0, border:`2px solid ${done ? cat.color : '#ddd'}`, background: done ? cat.color : 'transparent', display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, color:'#fff' }}>{done ? '✓' : ''}</div>
                        </div>
                      )}
                    </div>

                    {/* Notes panel */}
                    {noteOpen && !editMode && (
                      <div style={{ background:'#FFFDF8', border:`1.5px solid ${cat.bg}`, borderTop:'none', borderRadius:'0 0 14px 14px', padding:'12px 14px' }}>
                        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:6 }}>
                          <div style={{ fontSize:11, color:'#888', fontWeight:'bold' }}>📋 Notes & reminders</div>
                          {noteText && <button onClick={() => updateNote(key,'')} style={{ fontSize:10, color:'#e53935', background:'none', border:'none', cursor:'pointer' }}>Clear</button>}
                        </div>
                        <textarea value={noteText} onChange={e => updateNote(key, e.target.value)} placeholder="Add notes, shopping list, items to bring..." style={{ width:'100%', minHeight:80, padding:'8px 10px', borderRadius:10, border:'1.5px solid #eee', fontSize:12, resize:'vertical', outline:'none', boxSizing:'border-box', fontFamily:'Georgia,serif', lineHeight:1.6 }} />
                      </div>
                    )}

                    {/* Delete confirm */}
                    {isDeleting && (
                      <div style={{ background:'#FFF0F0', borderRadius:'0 0 12px 12px', padding:'8px 14px', display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:-4, border:'1.5px solid #FFCDD2', borderTop:'none' }}>
                        <span style={{ fontSize:12, color:'#c62828' }}>Delete this event?</span>
                        <div style={{ display:'flex', gap:6 }}>
                          <button onClick={() => setDeleteConfirm(null)} style={{ padding:'4px 12px', borderRadius:8, border:'1px solid #ccc', background:'#fff', fontSize:11, cursor:'pointer', color:'#666' }}>Cancel</button>
                          <button onClick={() => deleteItem(realIdx)} style={{ padding:'4px 12px', borderRadius:8, border:'none', background:'#e53935', fontSize:11, cursor:'pointer', color:'#fff', fontWeight:'bold' }}>Delete</button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Add button */}
            {editMode && !showAddForm && (
              <button onClick={() => { setShowAddForm(true); setEditingIdx(null); setNewItem(EMPTY_FORM); }} style={{ width:'100%', marginTop:12, padding:'13px', borderRadius:14, border:'2px dashed #E91E8C66', background:'rgba(233,30,140,0.04)', color:'#E91E8C', fontSize:14, cursor:'pointer', fontWeight:'bold' }}>
                + Add event
              </button>
            )}

            {/* Form */}
            {editMode && showAddForm && (
              <div style={{ background:'#fff', borderRadius:16, padding:'16px', marginTop:12, boxShadow:'0 4px 20px rgba(233,30,140,0.10)', border:'1.5px solid #F4845F44' }}>
                <div style={{ fontSize:14, fontWeight:'bold', color:'#1a1a2e', marginBottom:12 }}>{editingIdx !== null ? '✏️ Edit event' : '➕ New event'}</div>

                {/* Icon */}
                <div style={{ marginBottom:10 }}>
                  <div style={{ fontSize:11, color:'#888', marginBottom:4 }}>Icon</div>
                  <button onClick={() => setShowIconPicker(!showIconPicker)} style={{ fontSize:22, padding:'6px 12px', borderRadius:10, border:'1.5px solid #eee', background:'#fafafa', cursor:'pointer' }}>{newItem.icon}</button>
                  {showIconPicker && (
                    <div style={{ display:'flex', flexWrap:'wrap', gap:5, marginTop:8, background:'#fafafa', borderRadius:12, padding:'10px', border:'1px solid #eee' }}>
                      {ICONS.map(ic => <button key={ic} onClick={() => { setNewItem({...newItem,icon:ic}); setShowIconPicker(false); }} style={{ fontSize:20, padding:'4px 6px', borderRadius:8, border: newItem.icon===ic ? '2px solid #F4845F' : '1.5px solid #eee', background: newItem.icon===ic ? '#FEF0EB' : '#fff', cursor:'pointer' }}>{ic}</button>)}
                    </div>
                  )}
                </div>

                {[
                  { label:'Time *',              field:'time',      type:'time',   placeholder:'' },
                  { label:'Description *',        field:'label',     type:'text',   placeholder:'e.g. Pilates, Doctor appointment...' },
                  { label:'Duration (optional)',  field:'duration',  type:'text',   placeholder:'e.g. 1h, 45min...' },
                  { label:'🚗 Travel time (minutes before)', field:'travelMin', type:'number', placeholder:'e.g. 15, 30, 45...' },
                ].map(({label,field,type,placeholder}) => (
                  <div key={field} style={{ marginBottom:10 }}>
                    <div style={{ fontSize:11, color:'#888', marginBottom:4 }}>{label}</div>
                    <input type={type} value={newItem[field]} onChange={e => setNewItem({...newItem,[field]:e.target.value})} placeholder={placeholder}
                      style={{ width:'100%', padding:'9px 12px', borderRadius:10, border:'1.5px solid #eee', fontSize:13, boxSizing:'border-box', outline:'none' }} />
                    {field==='travelMin' && newItem.travelMin && Number(newItem.travelMin)>0 && newItem.time && (
                      <div style={{ marginTop:5, fontSize:11, color:'#2196C4', background:'#E3F4FB', borderRadius:8, padding:'5px 10px', display:'inline-block' }}>
                        🚗 "Leave for {newItem.label||'...'}" added at {subtractMinutes(newItem.time, newItem.travelMin)}
                      </div>
                    )}
                  </div>
                ))}

                <div style={{ marginBottom:14 }}>
                  <div style={{ fontSize:11, color:'#888', marginBottom:6 }}>Category</div>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:5 }}>
                    {Object.entries(CATEGORIES).map(([key,cat]) => (
                      <button key={key} onClick={() => setNewItem({...newItem,cat:key})} style={{ padding:'5px 11px', borderRadius:20, border:'1.5px solid', borderColor: newItem.cat===key ? cat.color : '#e0e0e0', background: newItem.cat===key ? cat.bg : 'transparent', color: newItem.cat===key ? cat.color : '#999', fontSize:11, cursor:'pointer', fontWeight: newItem.cat===key ? 'bold' : 'normal' }}>{cat.label}</button>
                    ))}
                  </div>
                </div>

                <div style={{ display:'flex', gap:8 }}>
                  <button onClick={cancelForm} style={{ flex:1, padding:'11px', borderRadius:12, border:'1.5px solid #eee', background:'#fff', fontSize:13, cursor:'pointer', color:'#666' }}>Cancel</button>
                  <button onClick={saveItem} style={{ flex:2, padding:'11px', borderRadius:12, border:'none', background:'linear-gradient(135deg,#F4845F,#E91E8C)', fontSize:13, cursor:'pointer', color:'#fff', fontWeight:'bold' }}>{editingIdx !== null ? 'Save changes' : 'Add event'}</button>
                </div>
              </div>
            )}
          </>
        )}

        {/* ── INSIGHTS ── */}
        {view === 'insights' && (
          <div style={{ display:'flex', flexDirection:'column', gap:10, marginTop:4 }}>
            <div style={{ fontSize:18, fontWeight:'bold', color:'#1a1a2e', marginBottom:2 }}>💡 Your routine insights</div>
            <div style={{ fontSize:12, color:'#aaa', marginBottom:8 }}>Personalized analysis to help you improve week by week</div>
            {INSIGHTS.map((insight,i) => {
              const c = INSIGHT_COLORS[insight.type];
              return (
                <div key={i} style={{ background:c.bg, borderRadius:14, padding:'14px 16px', borderLeft:`4px solid ${c.border}` }}>
                  <div style={{ fontSize:14, fontWeight:'bold', color:c.text, marginBottom:4 }}>{insight.icon} {insight.title}</div>
                  <div style={{ fontSize:12, color:c.text, opacity:0.85, lineHeight:1.6 }}>{insight.desc}</div>
                </div>
              );
            })}
            <div style={{ background:'#fff', borderRadius:16, padding:'16px', marginTop:8, boxShadow:'0 1px 8px rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize:14, fontWeight:'bold', color:'#1a1a2e', marginBottom:12 }}>📊 Weekly distribution</div>
              {DAYS.map((d,i) => {
                const count = schedule[d].length;
                const heavy = count >= 11;
                return (
                  <div key={d} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
                    <div style={{ width:28, fontSize:11, color:'#666', fontWeight:'bold' }}>{d}</div>
                    <div style={{ flex:1, background:'#f0f0f0', borderRadius:6, height:8, overflow:'hidden' }}>
                      <div style={{ width:`${(count/13)*100}%`, height:'100%', background: heavy ? 'linear-gradient(90deg,#F4845F,#E91E8C)' : 'linear-gradient(90deg,#4CAF82,#2196C4)', borderRadius:6 }} />
                    </div>
                    <div style={{ width:20, fontSize:11, color: heavy ? '#F4845F' : '#4CAF82', fontWeight:'bold' }}>{count}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── SETTINGS ── */}
        {view === 'settings' && (
          <div style={{ display:'flex', flexDirection:'column', gap:12, marginTop:4 }}>
            <div style={{ fontSize:18, fontWeight:'bold', color:'#1a1a2e', marginBottom:2 }}>⚙️ Settings</div>

            <div style={{ background:'#fff', borderRadius:16, padding:'16px', boxShadow:'0 1px 8px rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize:14, fontWeight:'bold', color:'#1a1a2e', marginBottom:8 }}>👤 Account</div>
              <div style={{ fontSize:13, color:'#666', marginBottom:12 }}>{session.user.email}</div>
              <button onClick={handleSignOut} style={{ width:'100%', padding:'11px', borderRadius:12, border:'1.5px solid #eee', background:'#fff', fontSize:13, cursor:'pointer', color:'#666' }}>Sign out</button>
            </div>

            <div style={{ background:'#fff', borderRadius:16, padding:'16px', boxShadow:'0 1px 8px rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize:14, fontWeight:'bold', color:'#1a1a2e', marginBottom:8 }}>💾 Storage</div>
              <div style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 12px', background:'#EBF7F1', borderRadius:12 }}>
                <div style={{ fontSize:20 }}>✅</div>
                <div>
                  <div style={{ fontSize:13, fontWeight:'bold', color:'#1B6B3A' }}>Cloud sync active</div>
                  <div style={{ fontSize:11, color:'#4CAF82' }}>All changes saved automatically to your account</div>
                </div>
              </div>
            </div>

            <div style={{ background:'#fff', borderRadius:16, padding:'16px', boxShadow:'0 1px 8px rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize:14, fontWeight:'bold', color:'#1a1a2e', marginBottom:10 }}>📋 Weekly summary</div>
              {DAYS.map((d,i) => (
                <div key={d} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'8px 0', borderBottom: i<4 ? '1px solid #f5f5f5' : 'none' }}>
                  <span style={{ fontSize:13, color:'#444' }}>{DAYS_FULL[i]}</span>
                  <span style={{ fontSize:12, color:'#888' }}>{schedule[d].length} events</span>
                </div>
              ))}
              <div style={{ display:'flex', justifyContent:'space-between', paddingTop:10, marginTop:4, borderTop:'2px solid #f0f0f0' }}>
                <span style={{ fontSize:13, fontWeight:'bold', color:'#1a1a2e' }}>Total</span>
                <span style={{ fontSize:13, fontWeight:'bold', color:'#F4845F' }}>{Object.values(schedule).flat().length} events</span>
              </div>
            </div>
          </div>
        )}

        <div style={{ textAlign:'center', padding:'20px 0 8px', color:'#ccc', fontSize:10 }}>
          My Routine · 2026 · Made with 💛
        </div>
      </div>
    </div>
  );
}
