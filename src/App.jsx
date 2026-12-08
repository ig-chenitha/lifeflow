import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity, Apple, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check,
  ChevronDown, ChevronRight, CircleHelp, Clock3, Crown, Dumbbell, Footprints,
  Gauge, Heart, Home, LayoutDashboard, LogOut, Menu, Moon, MoreHorizontal,
  Plus, Settings, ShieldCheck, Sparkles, Target, TrendingUp, UserRound, Users,
  Weight, X, Zap, Ticket, Download, RefreshCw
} from 'lucide-react';

const GREEN = '#c5ff16';
const APP_VERSION = import.meta.env.VITE_APP_VERSION || '1.0.3';
const UPDATER_ENABLED = import.meta.env.VITE_UPDATER_ENABLED === 'true';
const defaultProfile = {
  firstName: '', lastName: '', birthYear: '', birthMonth: '', birthDate: '',
  age: '', height: '', weight: '', email: '', phone: '', country: ''
};
const initialStats = { steps: 5842, water: 5, sleep: 7.25, weight: 68.4, workouts: 3, calories: 1840 };
const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'activity', label: 'Activity', icon: Activity },
  { id: 'nutrition', label: 'Nutrition', icon: Apple },
  { id: 'sleep', label: 'Sleep', icon: Moon },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
  { id: 'goals', label: 'My goals', icon: Target },
  { id: 'membership', label: 'Membership code', icon: Ticket }
];
const plans = [
  { id: 'Free', price: 'LKR 0', period: 'forever', description: 'A healthier everyday, at your pace.', features: ['Personal wellness dashboard', 'Daily steps, sleep & weight logs', '3 active goals', 'Basic weekly summary'], action: 'Current plan' },
  { id: 'Pro', price: 'LKR 1,490', period: '/ month', description: 'More clarity. More momentum.', features: ['Everything in Free', 'Advanced trends & analytics', 'Unlimited goals & reminders', 'Monthly wellness reports', 'Custom dashboard widgets'], action: 'Choose Pro', featured: true },
  { id: 'Max', price: 'LKR 2,990', period: '/ month', description: 'Your complete wellness toolkit.', features: ['Everything in Pro', 'Deeper personalised insights', 'Unlimited history & exports', 'Premium progress reports', 'Priority product support'], action: 'Choose Max' }
];

function readStore(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
}
function Greeting() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  return greeting;
}
function Brand({ compact = false }) {
  return <div className="brand">
    <div className="brand-mark"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="31" cy="9" r="5.4"/><path d="M25 15 17 20 9 18 6 22 17 27 25 23 31 28 39 25 42 20 33 21 27 17 34 14 31 10Z"/><path d="m24 25-8 9 5 3 9-8 5 7 5-2-7-13Z"/><path d="m15 33-8 8h7l9-8Z"/></svg></div>
    {!compact && <span>life<span className="brand-light">flow</span></span>}
  </div>;
}
function CardTitle({ icon: Icon, title, detail, action }) {
  return <div className="card-title"><div className="card-title-left"><span className="mini-icon"><Icon size={15}/></span><div><strong>{title}</strong>{detail && <small>{detail}</small>}</div></div>{action || <button className="icon-btn" aria-label="More options"><MoreHorizontal size={18}/></button>}</div>;
}
function StatCard({ icon: Icon, label, value, unit, change, tone = 'green', sub }) {
  return <div className="stat-card"><div className="stat-top"><span className="stat-icon"><Icon size={17}/></span><span className="stat-label">{label}</span><span className={'trend ' + tone}><ArrowUpRight size={12}/>{change}</span></div><div className="stat-value">{value}<span>{unit}</span></div><div className="stat-sub">{sub}</div></div>;
}
function MiniBars({ values, active = 5 }) {
  return <div className="mini-bars">{values.map((v,i)=><div className="mini-bar-wrap" key={i}><div className={'mini-bar ' + (i===active?'active':'')} style={{height: v+'%'}}/><span>{['M','T','W','T','F','S','S'][i]}</span></div>)}</div>;
}
function Setup({ onComplete }) {
  const [form,setForm] = useState(defaultProfile);
  const [error,setError] = useState('');
  const [guestMode,setGuestMode] = useState(false);
  const [guestName,setGuestName] = useState('');
  const update = (key,value) => setForm(f=>({...f,[key]:value}));
  const submit = e => {
    e.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim() || !form.birthYear || !form.birthMonth || !form.birthDate || !form.age || !form.height || !form.weight || !form.email.trim() || !form.phone.trim() || !form.country) {
      setError('Please complete all required profile details before continuing.'); return;
    }
    const age = form.age || String(Math.max(0,new Date().getFullYear()-Number(form.birthYear)));
    onComplete({...form,age});
  };
  return <div className="setup-screen"><div className="setup-glow glow-one"/><div className="setup-glow glow-two"/>
    <div className="setup-top"><Brand/><span className="setup-step"><span/> YOUR PERSONAL WELLNESS SPACE</span></div>
    <div className="setup-layout"><div className="setup-intro"><div className="eyebrow"><Sparkles size={14}/> A FRESH START</div><h1>Make space for<br/><span>your wellbeing.</span></h1><p>Let's get to know you. A few details help LifeFlow shape a wellness dashboard that feels like yours.</p><div className="setup-benefit"><ShieldCheck size={18}/><span>Your details stay on this device in this starter version.</span></div><div className="setup-preview"><div className="preview-orbit"/><div className="preview-person"><Heart size={27}/></div><div className="preview-caption"><strong>Your life. Your flow.</strong><small>One day at a time.</small></div></div></div>
      <form className="setup-form" onSubmit={submit}><div className="form-heading"><div><span className="eyebrow">LET'S GET STARTED</span><h2>Your profile</h2></div><span className="form-count">01 / 01</span></div>
        <div className="form-grid">
          <label>First name<input required value={form.firstName} onChange={e=>update('firstName',e.target.value)} placeholder="e.g. Alex"/></label>
          <label>Last name<input required value={form.lastName} onChange={e=>update('lastName',e.target.value)} placeholder="e.g. Morgan"/></label>
          <label>Birth year<input type="number" min="1900" max={new Date().getFullYear()} value={form.birthYear} onChange={e=>update('birthYear',e.target.value)} placeholder="1998"/></label>
          <label>Birth month<select required value={form.birthMonth} onChange={e=>update('birthMonth',e.target.value)}><option value="">Select month</option>{['January','February','March','April','May','June','July','August','September','October','November','December'].map((m,i)=><option key={m} value={i+1}>{m}</option>)}</select></label>
          <label>Birth date<input required type="number" min="1" max="31" value={form.birthDate} onChange={e=>update('birthDate',e.target.value)} placeholder="Day"/></label>
          <label>Age<input required type="number" min="1" max="120" value={form.age} onChange={e=>update('age',e.target.value)} placeholder="Auto calculated if blank"/></label>
          <label>Height (cm)<input required type="number" min="50" max="260" value={form.height} onChange={e=>update('height',e.target.value)} placeholder="e.g. 175"/></label>
          <label>Weight (kg)<input required type="number" min="10" max="400" step="0.1" value={form.weight} onChange={e=>update('weight',e.target.value)} placeholder="e.g. 68.5"/></label>
          <label className="span-two">Email address<input type="email" required value={form.email} onChange={e=>update('email',e.target.value)} placeholder="you@example.com"/></label>
          <label>Phone number<input required type="tel" value={form.phone} onChange={e=>update('phone',e.target.value)} placeholder="+94 77 123 4567"/></label>
          <label>Country<select required value={form.country} onChange={e=>update('country',e.target.value)}><option value="">Choose country</option>{['Sri Lanka','India','United States','United Kingdom','Australia','Canada','Singapore','United Arab Emirates','Other'].map(c=><option key={c}>{c}</option>)}</select></label>
        </div>
        {error && <p className="form-error">{error}</p>}
        <div className="form-foot"><span><ShieldCheck size={15}/> No password required</span><button className="primary-btn" type="submit">Create my LifeFlow <ChevronRight size={17}/></button></div>
        <p className="privacy-note">By continuing, you agree to use LifeFlow responsibly. This demo stores profile data locally and is not a medical service.</p>
      </form>
      <div className="guest-entry">
        <div className="guest-entry-copy"><strong>Just exploring?</strong><span>Continue as a guest. We only need your name.</span></div>
        {!guestMode ? <button type="button" className="guest-toggle" onClick={()=>setGuestMode(true)}>Continue as guest <ChevronRight size={15}/></button> : <form className="guest-form" onSubmit={e=>{e.preventDefault();if(guestName.trim())onComplete({...defaultProfile,firstName:guestName.trim(),isGuest:true})}}><input autoFocus required maxLength={40} value={guestName} onChange={e=>setGuestName(e.target.value)} placeholder="Your name" aria-label="Your name"/><button className="primary-btn" type="submit">Enter LifeFlow <ChevronRight size={15}/></button></form>}
      </div>
    </div>
  </div>;
}
function Sidebar({ active, setActive, profile, onLogout, mobileOpen, setMobileOpen }) {
  return <><div className={'sidebar-backdrop '+(mobileOpen?'show':'')} onClick={()=>setMobileOpen(false)}/><aside className={'sidebar '+(mobileOpen?'mobile-open':'')}><div className="sidebar-brand"><Brand/><button className="close-mobile" onClick={()=>setMobileOpen(false)}><X size={18}/></button></div>
    <div className="workspace-label">WORKSPACE</div><nav>{navItems.map(item=><button key={item.id} onClick={()=>{setActive(item.id);setMobileOpen(false)}} className={'nav-item '+(active===item.id?'selected':'')}><item.icon size={18}/><span>{item.label}</span>{item.id==='overview'&&<span className="nav-dot"/>}</button>)}</nav>
    <div className="sidebar-divider"/>
    <button className={'nav-item '+(active==='plans'?'selected':'')} onClick={()=>{setActive('plans');setMobileOpen(false)}}><Crown size={18}/><span>Plans & pricing</span></button>
    <button className={'nav-item '+(active==='settings'?'selected':'')} onClick={()=>{setActive('settings');setMobileOpen(false)}}><Settings size={18}/><span>Settings</span></button>
    <div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-orb"><Zap size={20}/></div><span className="upgrade-kicker">LEVEL UP YOUR FLOW</span><strong>A little more<br/>room to grow.</strong><p>Unlock insights and build better habits.</p><button onClick={()=>setActive('plans')}>Explore Pro <ArrowUpRight size={14}/></button></div>
      <div className="sidebar-user"><div className="avatar">{profile.firstName?.[0]}</div><div className="user-lines"><strong>{profile.firstName}{profile.lastName ? ' '+profile.lastName : ''}</strong><small>{profile.isGuest ? 'Guest account' : (profile.email || 'LifeFlow member')}</small></div><button className="icon-btn" title="Sign out" onClick={onLogout}><LogOut size={16}/></button></div>
    </div></aside></>;
}
function Overview({profile,stats,setStats,setActive}) {
  const first = profile.firstName || 'there';
  const [water,setWater] = useState(stats.water);
  const [steps,setSteps] = useState(stats.steps);
  const [weight,setWeight] = useState(stats.weight);
  const [showWeight,setShowWeight] = useState(false);
  const addWater = () => {const n=Math.min(12,water+1);setWater(n);setStats(s=>({...s,water:n}));};
  const addSteps = () => {const n=steps+500;setSteps(n);setStats(s=>({...s,steps:n}));};
  return <div className="page-content">
    <div className="welcome-row"><div><div className="eyebrow date-eyebrow"><span className="live-dot"/>{new Intl.DateTimeFormat('en',{weekday:'long',month:'long',day:'numeric'}).format(new Date()).toUpperCase()}</div><h1>{Greeting()},{' '}{first} <span className="wave">✳</span></h1><p>Small steps add up. Here's your day at a glance.</p></div><button className="date-pill"><CalendarDays size={15}/>{new Intl.DateTimeFormat('en',{month:'short',day:'numeric',year:'numeric'}).format(new Date())}<ChevronDown size={14}/></button></div>
    <div className="stat-grid"><StatCard icon={Footprints} label="Steps today" value={steps.toLocaleString()} unit=" steps" change="+12.8%" sub="Your daily goal is 8,000 steps"/><StatCard icon={Heart} label="Heart rate" value="72" unit=" bpm" change="Resting" tone="neutral" sub="Manual entry · Not connected"/><StatCard icon={Moon} label="Sleep last night" value={stats.sleep.toFixed(1)} unit=" hrs" change="+0.6 hrs" sub="Goal: 8 hours"/><StatCard icon={Weight} label="Current weight" value={weight.toFixed(1)} unit=" kg" change="Log today" tone="neutral" sub="Personal tracking only"/></div>
    <div className="dashboard-grid">
      <section className="panel energy-panel"><CardTitle icon={Gauge} title="Your daily movement" detail="A little progress every day"/><div className="movement-summary"><div><strong>{Math.min(100,Math.round(steps/8000*100))}<small>%</small></strong><span>of daily step goal</span></div><div className="ring-wrap"><svg viewBox="0 0 120 120"><circle className="ring-track" cx="60" cy="60" r="48"/><circle className="ring-progress" cx="60" cy="60" r="48" strokeDasharray={301} strokeDashoffset={301-(301*Math.min(steps/8000,1))}/></svg><div className="ring-center"><Footprints size={20}/><b>{(steps/1000).toFixed(1)}k</b><small>steps</small></div></div></div><div className="goal-row"><div className="goal-label"><span>Walking</span><b>{steps.toLocaleString()} / 8,000</b></div><div className="progress-track"><i style={{width:Math.min(100,steps/8000*100)+'%'}}/></div></div><div className="goal-row"><div className="goal-label"><span>Workout sessions</span><b>{stats.workouts} / 5</b></div><div className="progress-track purple"><i style={{width:stats.workouts/5*100+'%'}}/></div></div><div className="goal-row"><div className="goal-label"><span>Daily movement</span><b>Good momentum</b></div><div className="progress-track blue"><i style={{width:'64%'}}/></div></div><button className="text-link" onClick={()=>setActive('activity')}>View activity details <ChevronRight size={14}/></button></section>
      <section className="panel activity-panel"><CardTitle icon={Activity} title="Activity overview" detail="Your movement this week"/><div className="chart-legend"><span><i className="legend-green"/>Steps</span><span><i className="legend-dark"/>Workouts</span></div><MiniBars values={[42,68,54,82,60,94,48]}/><div className="chart-footer"><div><strong>5.8k</strong><small>Daily average</small></div><div><strong>+18%</strong><small>vs last week</small></div><div><strong>3</strong><small>Workouts</small></div></div></section>
      <section className="panel hydration-panel"><CardTitle icon={Apple} title="Hydration" detail="Keep your energy flowing"/><div className="water-row"><div><strong>{water}<small> / 8</small></strong><span>glasses today</span></div><div className="water-glasses">{Array.from({length:8},(_,i)=><div key={i} className={i<water?'filled':''}><span/></div>)}</div></div><button className="soft-btn" onClick={addWater}><Plus size={15}/> Add a glass</button></section>
      <section className="panel sleep-panel"><CardTitle icon={Moon} title="Sleep analysis" detail="Rest is part of the journey"/><div className="sleep-main"><div className="sleep-score"><div className="sleep-icon"><Moon size={18}/></div><div><strong>85<small>/100</small></strong><span>Sleep score</span></div></div><div className="sleep-duration"><strong>{Math.floor(stats.sleep)}h {Math.round((stats.sleep%1)*60)}m</strong><span>Duration</span></div></div><div className="sleep-chart"><div className="sleep-bars">{[45,55,38,68,83,60,72].map((v,i)=><div key={i} className={i===4?'today':''} style={{height:v+'%'}}/>)}</div><div className="sleep-days"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div></section>
    </div>
    <div className="bottom-grid"><section className="panel quick-panel"><CardTitle icon={Zap} title="Quick actions" detail="Keep your momentum"/><div className="quick-actions"><button onClick={addSteps}><span className="quick-icon lime"><Footprints size={19}/></span><b>Log 500 steps</b><small>+500 to today's total</small></button><button onClick={()=>setShowWeight(true)}><span className="quick-icon lilac"><Weight size={19}/></span><b>Log weight</b><small>Update your progress</small></button><button onClick={()=>setActive('goals')}><span className="quick-icon peach"><Target size={19}/></span><b>Set a goal</b><small>Make it happen</small></button></div></section><section className="quote-panel"><div className="quote-mark">“</div><p>Take care of your body. It's the only place you have to live.</p><span>A LITTLE REMINDER FOR TODAY</span></section></div>
    {showWeight&&<div className="modal-backdrop" onClick={()=>setShowWeight(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowWeight(false)}><X size={18}/></button><span className="eyebrow">PROGRESS LOG</span><h2>Update your weight</h2><p>Keep a gentle record of your journey.</p><label>Weight (kg)<input type="number" step="0.1" value={weight} onChange={e=>setWeight(Number(e.target.value))}/></label><button className="primary-btn full-btn" onClick={()=>{setStats(s=>({...s,weight}));setShowWeight(false)}}>Save entry <Check size={16}/></button></div></div>}
  </div>;
}
function SimplePage({page,stats,setStats}) {
  const content = {
    activity:{eyebrow:'MOVE WITH PURPOSE',title:'Your activity',desc:'Every move counts. Keep building a routine that works for you.',cards:[['Steps today',stats.steps.toLocaleString(),'steps'],['Workouts this week',stats.workouts,'sessions'],['Active minutes','185','mins']],items:['Daily step goal','Movement breaks','Weekly workout rhythm']},
    nutrition:{eyebrow:'FUEL YOUR DAY',title:'Nutrition & hydration',desc:'Build a balanced routine with simple, mindful check-ins.',cards:[['Water today',stats.water+'/8','glasses'],['Calories logged',stats.calories.toLocaleString(),'kcal'],['Meals today','2','logged']],items:['Hydration check-in','Meal planning','Mindful eating']},
    sleep:{eyebrow:'REST & RESET',title:'Sleep overview',desc:'Rest is not a reward. It is part of your wellbeing.',cards:[['Last night',stats.sleep.toFixed(1),'hours'],['Sleep goal','8','hours'],['Sleep score','85','/100']],items:['Consistent bedtime','Wind-down routine','Sleep quality notes']},
    progress:{eyebrow:'NOTICE YOUR GROWTH',title:'Your progress',desc:'Look back at the small wins that move you forward.',cards:[['Current weight',stats.weight.toFixed(1),'kg'],['Active goals','3','goals'],['Weekly consistency','78','%']],items:['Weekly progress report','Weight history','Personal milestones']},
    goals:{eyebrow:'MAKE IT MEANINGFUL',title:'Goals that move you',desc:'Choose a goal, make it yours, and celebrate each step.',cards:[['Daily steps','8,000','steps'],['Sleep','8','hours'],['Water','8','glasses']],items:['Walk 8,000 steps a day','Sleep for 8 hours','Drink 8 glasses of water']}
  }[page] || {eyebrow:'YOUR SPACE',title:'Welcome to LifeFlow',desc:'Your personal wellness space.',cards:[],items:[]};
  const [done,setDone] = useState([]);
  return <div className="page-content"><div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/>{content.eyebrow}</div><h1>{content.title}</h1><p>{content.desc}</p></div></div><div className="simple-stats">{content.cards.map(([a,b,c])=><div className="panel simple-stat" key={a}><span>{a}</span><strong>{b}<small>{c}</small></strong></div>)}</div><div className="panel routine-panel"><CardTitle icon={Target} title={page==='goals'?'Your daily goals':'Build your routine'} detail="Tap an item when you've completed it"/>{content.items.map((item,i)=><button className={'routine-item '+(done.includes(i)?'done':'')} key={item} onClick={()=>setDone(d=>d.includes(i)?d.filter(x=>x!==i):[...d,i])}><span className="check-circle">{done.includes(i)&&<Check size={14}/>}</span><span>{item}</span><small>{done.includes(i)?'Completed':'Mark complete'}</small></button>)}</div><p className="demo-note"><ShieldCheck size={15}/> LifeFlow is a personal tracking tool, not a medical device. Activity and health values shown here are sample or manually entered data.</p></div>;
}

function Membership({ profile, onActivate, membership }) {
  const [code,setCode] = useState('');
  const [status,setStatus] = useState('');
  const [busy,setBusy] = useState(false);
  const submit = async e => {
    e.preventDefault(); setStatus(''); setBusy(true);
    const entered = code.trim().toUpperCase();
    if (entered !== 'LF70405') { setStatus('That code is not recognised. Please check it and try again.'); setBusy(false); return; }
    const endpoint = import.meta.env.VITE_MEMBERSHIP_API_URL;
    if (endpoint) {
      try {
        const response = await fetch(endpoint, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({code:entered,email:profile.email}) });
        const data = await response.json();
        if (!response.ok || !data?.valid) { setStatus(data?.message || 'This membership code has reached its claim limit.'); setBusy(false); return; }
      } catch { setStatus('Membership verification is temporarily unavailable.'); setBusy(false); return; }
    }
    onActivate({code:entered,activatedAt:new Date().toISOString(),label:'Membership User'});
    setStatus('Membership activated. All Pro and Max features are now unlocked on this device.');
    setBusy(false);
  };
  return <div className="page-content"><div className="welcome-row"><div><div className="eyebrow"><Ticket size={13}/> EXCLUSIVE ACCESS</div><h1>Membership access</h1><p>Enter your exclusive code to unlock the complete LifeFlow experience.</p></div></div>
    {membership ? <div className="panel member-success"><div className="member-emblem"><Crown size={26}/></div><div><span className="eyebrow">ACCESS ACTIVE</span><h2>You're a Membership User</h2><p>All Free, Pro and Max features are unlocked on this device.</p><div className="member-perks"><span><Check size={14}/> Advanced analytics</span><span><Check size={14}/> Unlimited goals</span><span><Check size={14}/> Premium reports</span><span><Check size={14}/> Premium features</span></div></div><span className="member-pill">MEMBERSHIP USER</span></div> :
    <div className="panel membership-panel"><div className="membership-art"><div className="membership-orbit"/><Crown size={38}/><span>ALL ACCESS</span></div><div className="membership-copy"><span className="eyebrow">UNLOCK YOUR FULL POTENTIAL</span><h2>One code. Every plan.</h2><p>Enjoy everything included in Free, Pro and Max without a subscription payment.</p><form onSubmit={submit}><label>Membership code<input autoComplete="off" value={code} onChange={e=>setCode(e.target.value)} placeholder="Enter your code" maxLength={24}/></label><button className="primary-btn full-btn" type="submit" disabled={busy || !code.trim()}>{busy?'Checking code…':'Activate membership'} <ChevronRight size={16}/></button></form>{status&&<p className={status.startsWith('Membership activated')?'success-note':'form-error'}>{status}</p>}<small className="membership-fineprint"><ShieldCheck size={14}/> A shared server validator is required to enforce a two-person global claim limit.</small></div></div>}
  </div>;
}
function Plans({ membership = false }) {
  const [selected,setSelected] = useState(membership ? 'Membership User' : 'Free');
  return <div className="page-content"><div className="welcome-row"><div><div className="eyebrow"><Crown size={13}/> YOUR NEXT CHAPTER</div><h1>Find your flow.</h1><p>Choose the level of support that fits your wellness journey.</p></div></div><div className="plans-grid">{plans.map(plan=><div className={'plan-card '+(plan.featured?'featured':'')} key={plan.id}>{plan.featured&&<div className="popular-label"><Sparkles size={13}/> MOST POPULAR</div>}<div className="plan-name">{plan.id==='Max'&&<Crown size={18}/>} {plan.id}</div><p>{plan.description}</p><div className="plan-price">{plan.price}<small>{plan.period}</small></div><div className="plan-rule"/><div className="feature-label">WHAT'S INCLUDED</div>{plan.features.map(f=><div className="plan-feature" key={f}><span><Check size={13}/></span>{f}</div>)}<button className={selected===plan.id?'plan-current':'primary-btn plan-action'} onClick={()=>setSelected(plan.id)}>{selected===plan.id?'Selected plan':plan.action}</button></div>)}</div><p className="demo-note"><ShieldCheck size={15}/> Plan selection is a preview only. No payment is collected and premium entitlements are not activated in this version.</p></div>;
}
function SettingsPage({profile,onUpdate,onLogout}) {
  const [form,setForm] = useState(profile);
  const [saved,setSaved] = useState(false);
  const update=(k,v)=>setForm(f=>({...f,[k]:v}));
  return <div className="page-content"><div className="welcome-row"><div><div className="eyebrow">MAKE IT YOURS</div><h1>Settings</h1><p>Manage your personal details and LifeFlow experience.</p></div></div><div className="panel settings-panel"><CardTitle icon={UserRound} title="Personal information" detail="Your profile details"/><div className="settings-grid">{[['firstName','First name'],['lastName','Last name'],['email','Email'],['phone','Phone number'],['height','Height (cm)'],['weight','Weight (kg)'],['country','Country']].map(([k,label])=><label key={k}>{label}<input value={form[k]||''} onChange={e=>update(k,e.target.value)}/></label>)}</div><div className="settings-actions"><span>{saved?'Your profile has been saved.':'Changes are saved only on this device.'}</span><button className="primary-btn" onClick={()=>{onUpdate(form);setSaved(true)}}>Save changes <Check size={15}/></button></div></div><div className="panel privacy-panel"><ShieldCheck size={20}/><div><strong>Privacy & data</strong><p>Your profile and demo tracking data are stored locally in this app. There is no account password, cloud backup or connected health provider in this version.</p></div></div><div className="panel update-settings-panel"><div className="update-settings-icon"><RefreshCw size={19}/></div><div className="update-settings-copy"><span className="eyebrow">LIFEFLOW SOFTWARE</span><strong>Automatic updates</strong><p>{UPDATER_ENABLED ? 'LifeFlow checks for signed releases quietly at startup and installs new versions in the background.' : 'Automatic updates are ready to be enabled once the secure release signing key is configured in GitHub.'}</p><small>Current version · v{APP_VERSION}</small></div><span className="update-status-pill">{UPDATER_ENABLED ? 'AUTOMATIC UPDATES ON' : 'SIGNING SETUP REQUIRED'}</span></div><button className="logout-btn" onClick={onLogout}><LogOut size={16}/> Clear local profile & return to setup</button></div>;
}
export default function App() {
  const [profile,setProfile] = useState(()=>readStore('lifeflow-profile',null));
  const [stats,setStats] = useState(()=>readStore('lifeflow-stats',initialStats));
  const [active,setActive] = useState('overview');
  const [mobileOpen,setMobileOpen] = useState(false);
  const [membership,setMembership] = useState(()=>readStore('lifeflow-membership',null));
  const [updateNotice,setUpdateNotice] = useState(false);
  useEffect(()=>{if(membership)localStorage.setItem('lifeflow-membership',JSON.stringify(membership));else localStorage.removeItem('lifeflow-membership')},[membership]);
  useEffect(()=>{if(profile)localStorage.setItem('lifeflow-profile',JSON.stringify(profile));},[profile]);
  useEffect(()=>{
    const previousVersion = localStorage.getItem('lifeflow-last-run-version');
    if (previousVersion && previousVersion !== APP_VERSION) setUpdateNotice(true);
    localStorage.setItem('lifeflow-last-run-version', APP_VERSION);
  },[]);
  useEffect(()=>{
    if (!UPDATER_ENABLED || !window.__TAURI_INTERNALS__) return;
    let cancelled = false;
    const silentlyUpdate = async () => {
      try {
        const { check } = await import('@tauri-apps/plugin-updater');
        const update = await check();
        if (update && !cancelled) {
          await update.downloadAndInstall();
          if (!cancelled) {
            const { relaunch } = await import('@tauri-apps/plugin-process');
            await relaunch();
          }
        }
      } catch (error) {
        console.info('LifeFlow background update check will retry on next launch.', error);
      }
    };
    silentlyUpdate();
    return () => { cancelled = true; };
  }, []);
  useEffect(()=>localStorage.setItem('lifeflow-stats',JSON.stringify(stats)),[stats]);
  const title = ({overview:'Health overview',activity:'Activity',nutrition:'Nutrition',sleep:'Sleep',progress:'Progress',goals:'My goals',membership:'Membership access',plans:'Plans & pricing',settings:'Settings'})[active] || 'LifeFlow';
  if(!profile) return <Setup onComplete={p=>{setProfile(p);if(p.weight)setStats(s=>({...s,weight:Number(p.weight)}));}}/>;
  return <div className="app-shell"><Sidebar active={active} setActive={setActive} profile={profile} onLogout={()=>{localStorage.removeItem('lifeflow-profile');setProfile(null)}} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/><main className="main-area"><header className="topbar"><button className="mobile-menu icon-btn" onClick={()=>setMobileOpen(true)}><Menu size={21}/></button><div className="crumb"><span>LifeFlow</span><ChevronRight size={14}/><b>{title}</b></div><div className="topbar-actions"><button className="search-pill" onClick={()=>setActive('progress')}><span className="search-dot"/>Search your progress</button><button className="top-avatar" onClick={()=>setActive('settings')}>{profile.firstName?.[0]}</button></div></header><div className="lifeflow-ticker" aria-label="LifeFlow wellness reminder"><div className="lifeflow-ticker-track"><span>SMALL STEPS. STRONGER HABITS. BETTER DAYS.</span><i>✳</i><span>MOVE WITH PURPOSE</span><i>✳</i><span>HYDRATE • REST • REPEAT</span><i>✳</i><span>YOUR WELLNESS, YOUR PACE</span><i>✳</i><span>SMALL STEPS. STRONGER HABITS. BETTER DAYS.</span><i>✳</i><span>MOVE WITH PURPOSE</span><i>✳</i><span>HYDRATE • REST • REPEAT</span><i>✳</i><span>YOUR WELLNESS, YOUR PACE</span><i>✳</i></div></div><div className="main-scroll">{active==='overview'?<Overview profile={profile} stats={stats} setStats={setStats} setActive={setActive}/>:active==='membership'?<Membership profile={profile} membership={membership} onActivate={setMembership}/>:active==='plans'?<Plans membership={!!membership}/>:active==='settings'?<SettingsPage profile={profile} onUpdate={setProfile} onLogout={()=>{localStorage.removeItem('lifeflow-profile');setProfile(null)}}/>:<SimplePage page={active} stats={stats} setStats={setStats}/>}<footer className="app-footer"><Brand compact/><span>Made for your everyday wellbeing.</span><span>LifeFlow © {new Date().getFullYear()}</span></footer></div></main>{updateNotice&&<div className="modal-backdrop update-complete-backdrop"><div className="modal update-complete-modal" role="dialog" aria-modal="true" aria-labelledby="update-complete-title"><div className="update-complete-icon"><Check size={22}/></div><span className="eyebrow">UPDATE COMPLETE</span><h2 id="update-complete-title">LifeFlow is up to date</h2><p>Your app has been updated successfully to version {APP_VERSION}.</p><button className="primary-btn full-btn" onClick={()=>setUpdateNotice(false)}>Continue <ChevronRight size={16}/></button></div></div>}</div>;
}