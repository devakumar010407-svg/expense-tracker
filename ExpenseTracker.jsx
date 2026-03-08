import { useState, useEffect } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";

/* ── Fonts ── */
(() => {
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,700;1,600&display=swap";
  document.head.appendChild(l);
})();

/* ── CSS ── */
(() => {
  const s = document.createElement("style");
  s.textContent = `
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --fn:'Nunito',sans-serif; --fd:'Playfair Display',serif;
      --bg:#f0f2f5; --white:#fff; --border:rgba(0,0,0,0.08);
      --t1:#1a1a2e; --t2:#444466; --mu:#888899;
      --blue:#2563eb; --blue2:#1d4ed8;
      --green:#16a34a; --red:#dc2626; --orange:#ea580c;
      --indigo:#7c3aed; --teal:#0891b2; --pink:#db2777;
      --s1:0 1px 4px rgba(0,0,0,0.06); --s2:0 4px 16px rgba(0,0,0,0.08);
      --s3:0 8px 32px rgba(0,0,0,0.1); --s4:0 20px 60px rgba(0,0,0,0.12);
      --r:12px; --r2:18px; --r3:24px; --r4:32px;
    }
    html,body{height:100%;background:var(--bg);font-family:var(--fn);color:var(--t1);-webkit-font-smoothing:antialiased}
    ::-webkit-scrollbar{width:4px;height:4px}
    ::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.15);border-radius:99px}

    @keyframes FU{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
    @keyframes FI{from{opacity:0}to{opacity:1}}
    @keyframes SC{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:scale(1)}}
    @keyframes TI{0%{opacity:0;transform:translateX(-50%) translateY(10px)}100%{opacity:1;transform:translateX(-50%) translateY(0)}}

    /* AUTH */
    .auth-bg{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;
      background:linear-gradient(135deg,#e0e7ff 0%,#f0fdf4 50%,#fef3c7 100%)}
    .auth-card{background:var(--white);border-radius:var(--r4);box-shadow:var(--s4);border:1px solid var(--border);
      width:100%;max-width:460px;padding:48px 44px;animation:SC .5s cubic-bezier(.22,1,.36,1) both}
    .auth-brand{display:flex;align-items:center;gap:12px;margin-bottom:32px}
    .auth-brand-icon{width:46px;height:46px;background:linear-gradient(135deg,var(--blue),var(--blue2));
      border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;
      box-shadow:0 6px 20px rgba(37,99,235,.3)}
    .auth-brand-name{font-size:20px;font-weight:800;letter-spacing:-.5px}
    .auth-brand-name span{color:var(--blue)}
    .auth-h{font-family:var(--fd);font-size:32px;margin-bottom:6px;letter-spacing:-.3px;line-height:1.2}
    .auth-sub{font-size:14px;color:var(--mu);margin-bottom:28px}
    .auth-tabs{display:flex;background:#f1f5f9;border-radius:var(--r);padding:4px;gap:4px;margin-bottom:24px}
    .atab{flex:1;padding:10px;border:none;border-radius:9px;background:transparent;
      font-family:var(--fn);font-size:14px;font-weight:600;color:var(--mu);cursor:pointer;transition:all .15s}
    .atab.on{background:var(--white);color:var(--t1);box-shadow:var(--s1)}
    .fl{margin-bottom:14px}
    .fl label{display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;
      color:var(--t2);margin-bottom:6px}
    .fl input{width:100%;height:48px;background:#f8fafc;border:1.5px solid var(--border);border-radius:var(--r);
      padding:0 15px;font-family:var(--fn);font-size:15px;color:var(--t1);outline:none;
      transition:border-color .18s,background .18s,box-shadow .18s}
    .fl input:focus{background:var(--white);border-color:var(--blue);box-shadow:0 0 0 3px rgba(37,99,235,.1)}
    .fl input::placeholder{color:#c0c0d0}
    .btn-main{width:100%;height:50px;background:linear-gradient(135deg,var(--blue),var(--blue2));
      color:#fff;border:none;border-radius:var(--r2);font-family:var(--fn);font-size:15px;font-weight:700;
      cursor:pointer;box-shadow:0 4px 14px rgba(37,99,235,.28);transition:transform .13s,box-shadow .15s,filter .13s;margin-top:4px}
    .btn-main:hover{transform:translateY(-2px);box-shadow:0 8px 22px rgba(37,99,235,.36);filter:brightness(1.06)}
    .btn-main:active{transform:translateY(0)}
    .btn-main:disabled{opacity:.5;cursor:not-allowed;transform:none;filter:none}
    .auth-sw{text-align:center;font-size:13px;color:var(--mu);margin-top:18px}
    .auth-sw b{color:var(--blue);cursor:pointer;font-weight:700}
    .auth-sw b:hover{text-decoration:underline}
    .err{background:#fef2f2;border:1px solid rgba(220,38,38,.2);border-radius:var(--r);
      padding:11px 14px;font-size:13px;color:var(--red);margin-bottom:14px;display:flex;align-items:center;gap:8px}

    /* NAVBAR */
    .navbar{position:fixed;top:0;left:0;right:0;z-index:1000;height:60px;
      background:rgba(255,255,255,.92);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
      border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 28px;gap:6px;
      box-shadow:0 1px 0 rgba(0,0,0,0.04)}
    .nb-brand{display:flex;align-items:center;gap:9px;margin-right:28px;flex-shrink:0;cursor:pointer}
    .nb-brand-icon{width:32px;height:32px;background:linear-gradient(135deg,var(--blue),var(--blue2));
      border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:16px;
      box-shadow:0 3px 8px rgba(37,99,235,.25)}
    .nb-brand-name{font-size:15px;font-weight:800;letter-spacing:-.4px;color:var(--t1)}
    .nb-brand-name span{color:var(--blue)}
    .nb-links{display:flex;align-items:center;gap:2px;flex:1}
    .nb-btn{display:flex;align-items:center;gap:6px;padding:7px 13px;border-radius:9px;border:none;
      background:transparent;font-family:var(--fn);font-size:13px;font-weight:600;color:var(--mu);
      cursor:pointer;transition:background .13s,color .13s;white-space:nowrap}
    .nb-btn:hover{background:rgba(0,0,0,.05);color:var(--t1)}
    .nb-btn.active{background:rgba(37,99,235,.09);color:var(--blue)}
    .nb-btn-ic{font-size:14px;line-height:1}
    .nb-right{display:flex;align-items:center;gap:10px;margin-left:auto;flex-shrink:0}
    .nb-av{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--blue),var(--indigo));
      display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#fff;
      flex-shrink:0;border:2px solid rgba(37,99,235,.2)}
    .nb-uname{font-size:13px;font-weight:700;color:var(--t2)}
    .nb-out{height:34px;padding:0 14px;border-radius:9px;border:1.5px solid var(--border);
      background:transparent;font-family:var(--fn);font-size:12px;font-weight:600;color:var(--mu);
      cursor:pointer;transition:all .13s}
    .nb-out:hover{border-color:rgba(220,38,38,.3);color:var(--red);background:rgba(220,38,38,.05)}

    /* LAYOUT */
    .pw{margin-top:60px;padding:36px 44px;max-width:1200px;margin-left:auto;margin-right:auto;animation:FI .3s ease both}
    .ph{margin-bottom:28px}
    .pt{font-family:var(--fd);font-size:28px;letter-spacing:-.3px;line-height:1.2;margin-bottom:3px}
    .ps{font-size:14px;color:var(--mu)}

    /* CARDS */
    .card{background:var(--white);border-radius:var(--r3);border:1px solid var(--border);box-shadow:var(--s1);transition:box-shadow .2s,transform .2s}
    .card:hover{box-shadow:var(--s2)}
    .cp{padding:26px}

    /* GRIDS */
    .g4{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:22px}
    .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:22px}
    .g2{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:22px}
    .g21{display:grid;grid-template-columns:1.5fr 1fr;gap:20px;margin-bottom:22px}

    /* STAT CARD */
    .sc{padding:20px 22px}
    .sc-lbl{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.9px;color:var(--mu);
      margin-bottom:10px;display:flex;align-items:center;gap:5px}
    .sc-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0;display:inline-block}
    .sc-val{font-family:var(--fd);font-size:26px;letter-spacing:-.5px;line-height:1;margin-bottom:8px}
    .pill{display:inline-flex;align-items:center;font-size:11px;font-weight:700;padding:3px 9px;border-radius:99px}
    .pg{background:rgba(22,163,74,.1);color:var(--green)}
    .pr{background:rgba(220,38,38,.1);color:var(--red)}
    .pb{background:rgba(37,99,235,.1);color:var(--blue)}
    .po{background:rgba(234,88,12,.1);color:var(--orange)}
    .pm{background:rgba(136,136,153,.1);color:var(--mu)}

    /* SECTION */
    .sh{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
    .st{font-size:15px;font-weight:800;letter-spacing:-.2px}
    .sa{font-size:13px;color:var(--blue);font-weight:700;cursor:pointer;transition:opacity .13s}
    .sa:hover{opacity:.7}

    /* TX ROW */
    .txl{display:flex;flex-direction:column;gap:1px;overflow-y:auto}
    .txr{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:10px;transition:background .12s;animation:FU .3s ease both}
    .txr:hover{background:#f8fafc}
    .txic{width:38px;height:38px;border-radius:11px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:16px}
    .txi{flex:1;min-width:0}
    .txn{font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .txm{font-size:12px;color:var(--mu);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .txr2{text-align:right;flex-shrink:0}
    .txa{font-size:14px;font-weight:800;letter-spacing:-.3px}
    .txd{font-size:11px;color:var(--mu);margin-top:1px}
    .txdel{width:26px;height:26px;border-radius:7px;border:none;background:transparent;cursor:pointer;
      color:#c0c0d0;display:flex;align-items:center;justify-content:center;font-size:13px;
      transition:background .12s,color .12s;flex-shrink:0;opacity:0}
    .txr:hover .txdel{opacity:1}
    .txdel:hover{background:rgba(220,38,38,.1);color:var(--red)}

    /* EMPTY */
    .emp{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:56px 24px;gap:10px;text-align:center}
    .emp-ic{font-size:42px;opacity:.22}
    .emp-t{font-size:16px;font-weight:700;color:var(--t2)}
    .emp-h{font-size:13px;color:var(--mu);max-width:250px;line-height:1.55}

    /* CHART TOOLTIP */
    .ctt{background:var(--white);border:1px solid var(--border);border-radius:12px;padding:10px 14px;box-shadow:var(--s2);font-size:12px;font-family:var(--fn)}
    .ctl{color:var(--mu);font-size:10px;text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px}
    .ctv{font-weight:800;font-size:14px;letter-spacing:-.3px}

    /* FORM */
    .tgl{display:flex;gap:8px;margin-bottom:20px}
    .tb{flex:1;height:44px;border-radius:10px;border:1.5px solid var(--border);background:#f8fafc;
      color:var(--mu);font-family:var(--fn);font-size:14px;font-weight:700;cursor:pointer;
      display:flex;align-items:center;justify-content:center;gap:7px;transition:all .15s}
    .tb:hover:not(.ti):not(.te){background:var(--white);color:var(--t1)}
    .ti{background:rgba(22,163,74,.07);border-color:rgba(22,163,74,.3);color:var(--green)}
    .te{background:rgba(220,38,38,.07);border-color:rgba(220,38,38,.3);color:var(--red)}
    .fg2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
    .ff{margin-bottom:14px}
    .ff label{display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;color:var(--t2);margin-bottom:6px}
    .ff input,.ff select,.ff textarea{width:100%;background:#f8fafc;border:1.5px solid var(--border);border-radius:10px;
      padding:11px 13px;font-family:var(--fn);font-size:14px;color:var(--t1);outline:none;
      transition:border-color .18s,background .18s,box-shadow .18s;appearance:none}
    .ff input:focus,.ff select:focus,.ff textarea:focus{background:var(--white);border-color:var(--blue);box-shadow:0 0 0 3px rgba(37,99,235,.09)}
    .ff input::placeholder,.ff textarea::placeholder{color:#c0c0d0}
    .ff textarea{resize:vertical;min-height:80px;line-height:1.55}
    .ff select option{background:white}
    .aw{position:relative}
    .ap{position:absolute;left:13px;top:50%;transform:translateY(-50%);font-size:16px;font-weight:800;color:var(--mu);pointer-events:none}
    .aw input{padding-left:26px!important;font-size:22px!important;font-weight:900!important;letter-spacing:-.5px!important}
    .btn-sv{width:100%;height:48px;background:linear-gradient(135deg,var(--blue),var(--blue2));
      color:#fff;border:none;border-radius:10px;font-family:var(--fn);font-size:15px;font-weight:800;
      cursor:pointer;box-shadow:0 4px 14px rgba(37,99,235,.2);display:flex;align-items:center;
      justify-content:center;gap:8px;transition:transform .13s,box-shadow .15s,filter .13s}
    .btn-sv:hover{transform:translateY(-2px);box-shadow:0 7px 20px rgba(37,99,235,.3);filter:brightness(1.06)}
    .btn-sv:active{transform:translateY(0)}
    .btn-sv:disabled{opacity:.45;cursor:not-allowed;transform:none;filter:none;box-shadow:none}

    /* FILTER */
    .ftabs{display:flex;gap:4px;margin-bottom:14px;background:#f1f5f9;padding:4px;border-radius:10px;width:fit-content}
    .ftab{padding:6px 15px;border-radius:8px;border:none;background:transparent;font-family:var(--fn);
      font-size:13px;font-weight:600;color:var(--mu);cursor:pointer;transition:all .13s}
    .ftab.on{background:var(--white);color:var(--t1);font-weight:700;box-shadow:var(--s1)}

    /* SEARCH */
    .swrap{position:relative;margin-bottom:12px}
    .sico{position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:14px;color:var(--mu);pointer-events:none}
    .sinp{width:100%;height:40px;background:#f8fafc;border:1.5px solid var(--border);border-radius:10px;
      padding:0 12px 0 36px;font-family:var(--fn);font-size:14px;color:var(--t1);outline:none;
      transition:border-color .18s,box-shadow .18s}
    .sinp:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(37,99,235,.09);background:var(--white)}
    .sinp::placeholder{color:#c0c0d0}

    /* BALANCE HERO */
    .bh{background:linear-gradient(128deg,#2563eb 0%,#7c3aed 55%,#0891b2 100%);border-radius:var(--r4);
      padding:40px 44px;color:#fff;margin-bottom:22px;position:relative;overflow:hidden;
      box-shadow:0 16px 48px rgba(37,99,235,.28);animation:SC .5s cubic-bezier(.22,1,.36,1) both}
    .bh::before{content:'';position:absolute;top:-70px;right:-70px;width:260px;height:260px;
      background:rgba(255,255,255,.07);border-radius:50%}
    .bh::after{content:'';position:absolute;bottom:-50px;left:33%;width:190px;height:190px;
      background:rgba(255,255,255,.04);border-radius:50%}
    .bhl{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1.8px;opacity:.65;margin-bottom:8px}
    .bha{font-family:var(--fd);font-size:52px;font-style:italic;letter-spacing:-2px;line-height:1;margin-bottom:16px}
    .bhr{display:flex;gap:22px;font-size:13px;opacity:.82;flex-wrap:wrap}
    .bhi{display:flex;align-items:center;gap:6px}
    .bhd{width:7px;height:7px;border-radius:50%}

    /* TIPS */
    .tg{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:22px}
    .tc{background:var(--white);border:1px solid var(--border);border-radius:var(--r3);padding:20px;
      box-shadow:var(--s1);position:relative;overflow:hidden;animation:FU .4s ease both;transition:box-shadow .2s,transform .2s}
    .tc:hover{box-shadow:var(--s2);transform:translateY(-2px)}
    .tcs{position:absolute;top:0;left:0;right:0;height:3px}
    .tci{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px;margin-bottom:10px}
    .tct{font-size:14px;font-weight:800;margin-bottom:6px;letter-spacing:-.2px}
    .tcb{font-size:12px;color:var(--mu);line-height:1.6}
    .tce{margin-top:10px;font-size:11px;font-weight:700;display:inline-block;padding:3px 10px;border-radius:99px}

    /* PROGRESS */
    .pri{margin-bottom:14px}
    .prh{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
    .prn{font-size:13px;font-weight:600;color:var(--t2);display:flex;align-items:center;gap:6px}
    .prv{font-size:13px;font-weight:700}
    .prt{height:6px;background:#f1f5f9;border-radius:99px;overflow:hidden}
    .prf{height:100%;border-radius:99px;transition:width 1s cubic-bezier(.22,1,.36,1)}

    /* PROFILE */
    .phero{background:linear-gradient(135deg,#1a1a2e 0%,#16213e 100%);border-radius:var(--r4);
      padding:36px 44px;color:#fff;margin-bottom:22px;animation:SC .5s ease both;position:relative;overflow:hidden}
    .phero::before{content:'';position:absolute;top:-50px;right:-50px;width:200px;height:200px;
      background:rgba(255,255,255,.04);border-radius:50%}
    .pav{width:68px;height:68px;border-radius:50%;background:linear-gradient(135deg,var(--blue),var(--indigo));
      display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;color:#fff;
      margin-bottom:14px;border:3px solid rgba(255,255,255,.15)}
    .pnm{font-family:var(--fd);font-size:26px;font-style:italic;letter-spacing:-.4px;margin-bottom:3px}
    .pem{font-size:14px;opacity:.6}
    .pst{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
    .ps2{background:var(--white);border:1px solid var(--border);border-radius:var(--r2);padding:18px;box-shadow:var(--s1)}
    .psl{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.8px;margin-bottom:6px}
    .psv{font-family:var(--fd);font-size:22px;letter-spacing:-.4px}
    .pss{font-size:12px;color:var(--mu);margin-top:3px}
    .dz{background:rgba(220,38,38,.04);border:1px solid rgba(220,38,38,.13);border-radius:var(--r2);padding:22px}
    .btn-d{height:42px;padding:0 20px;background:var(--white);border:1.5px solid rgba(220,38,38,.28);
      border-radius:9px;font-family:var(--fn);font-size:13px;font-weight:700;color:var(--red);
      cursor:pointer;transition:all .13s}
    .btn-d:hover{background:var(--red);color:#fff;border-color:var(--red)}
    .btn-d:disabled{opacity:.4;cursor:not-allowed}

    /* TOAST */
    .toast{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);
      background:rgba(26,26,46,.94);color:#fff;padding:12px 22px;border-radius:99px;
      font-size:14px;font-weight:700;z-index:9999;display:flex;align-items:center;gap:8px;
      box-shadow:0 8px 30px rgba(0,0,0,.18);backdrop-filter:blur(14px);
      animation:TI .3s ease both;white-space:nowrap;pointer-events:none}

    /* RESPONSIVE */
    @media(max-width:1100px){.g4{grid-template-columns:repeat(2,1fr)}.g21{grid-template-columns:1fr}.tg{grid-template-columns:1fr}.pst{grid-template-columns:1fr 1fr}}
    @media(max-width:768px){.pw{padding:20px 16px}.navbar{padding:0 14px}.nb-links{gap:0}.nb-btn span.nb-lbl{display:none}.g3,.g2{grid-template-columns:1fr}.g4{grid-template-columns:1fr 1fr}}
  `;
  document.head.appendChild(s);
})();

/* ── DB ── */
const DB = {
  users: () => JSON.parse(localStorage.getItem("et_u") || "{}"),
  saveUsers: u => localStorage.setItem("et_u", JSON.stringify(u)),
  register(name, email, pw) {
    const u = this.users(), k = email.toLowerCase().trim();
    if (u[k]) return { ok: false, err: "Email already registered." };
    const id = "u" + Date.now();
    u[k] = { id, name: name.trim(), email: k, pw, at: new Date().toISOString() };
    this.saveUsers(u);
    return { ok: true, user: { id, name: name.trim(), email: k } };
  },
  login(email, pw) {
    const u = this.users()[email.toLowerCase().trim()];
    if (!u) return { ok: false, err: "No account found with this email." };
    if (u.pw !== pw) return { ok: false, err: "Incorrect password." };
    return { ok: true, user: { id: u.id, name: u.name, email: u.email } };
  },
  updateName(email, name) {
    const u = this.users();
    if (u[email]) { u[email].name = name; this.saveUsers(u); }
  },
  deleteAccount(email) {
    const u = this.users(), uid = u[email]?.id;
    delete u[email]; this.saveUsers(u);
    if (uid) localStorage.removeItem("et_tx_" + uid);
  },
  txs: uid => JSON.parse(localStorage.getItem("et_tx_" + uid) || "[]"),
  saveTxs: (uid, t) => localStorage.setItem("et_tx_" + uid, JSON.stringify(t)),
  addTx(uid, tx) {
    const list = this.txs(uid);
    const t = { ...tx, id: "tx" + Date.now() + Math.random().toString(36).slice(2, 6), at: new Date().toISOString() };
    list.unshift(t); this.saveTxs(uid, list); return t;
  },
  delTx(uid, id) { this.saveTxs(uid, this.txs(uid).filter(t => t.id !== id)); },
  clearTxs(uid) { localStorage.removeItem("et_tx_" + uid); },
  session: () => JSON.parse(sessionStorage.getItem("et_s") || "null"),
  setSession: u => sessionStorage.setItem("et_s", JSON.stringify(u)),
  clearSession: () => sessionStorage.removeItem("et_s"),
};

/* ── Constants ── */
const CATS = {
  Salary:        { ic: "💼", cl: "#16a34a", bg: "rgba(22,163,74,.1)"    },
  Freelance:     { ic: "💻", cl: "#2563eb", bg: "rgba(37,99,235,.1)"    },
  Investment:    { ic: "📈", cl: "#ea580c", bg: "rgba(234,88,12,.1)"    },
  "Side Income": { ic: "🎯", cl: "#0891b2", bg: "rgba(8,145,178,.1)"    },
  Gift:          { ic: "🎁", cl: "#db2777", bg: "rgba(219,39,119,.1)"   },
  Food:          { ic: "🍜", cl: "#ea580c", bg: "rgba(234,88,12,.1)"    },
  Transport:     { ic: "🚇", cl: "#7c3aed", bg: "rgba(124,58,237,.1)"   },
  Shopping:      { ic: "🛍️", cl: "#dc2626", bg: "rgba(220,38,38,.1)"    },
  Health:        { ic: "🏥", cl: "#16a34a", bg: "rgba(22,163,74,.1)"    },
  Entertainment: { ic: "🎬", cl: "#db2777", bg: "rgba(219,39,119,.1)"   },
  Bills:         { ic: "📋", cl: "#64748b", bg: "rgba(100,116,139,.1)"  },
  Education:     { ic: "📚", cl: "#2563eb", bg: "rgba(37,99,235,.1)"    },
  Travel:        { ic: "✈️", cl: "#0891b2", bg: "rgba(8,145,178,.1)"    },
  Rent:          { ic: "🏠", cl: "#7c3aed", bg: "rgba(124,58,237,.1)"   },
  Other:         { ic: "📦", cl: "#94a3b8", bg: "rgba(148,163,184,.1)"  },
};
const INC = ["Salary","Freelance","Investment","Side Income","Gift","Other"];
const EXP = ["Food","Transport","Shopping","Health","Entertainment","Bills","Education","Travel","Rent","Other"];
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const td  = () => new Date().toISOString().split("T")[0];

const fmt = n => {
  const a = Math.abs(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (n < 0 ? "-₹" : "₹") + a;
};
const fmtk = v => {
  if (v >= 100000) return "₹" + (v / 100000).toFixed(1) + "L";
  if (v >= 1000)   return "₹" + (v / 1000).toFixed(0) + "k";
  return "₹" + v;
};

/* ── Shared ── */
const CT = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="ctt">
      <div className="ctl">{label}</div>
      {payload.map((p, i) => <div key={i} className="ctv" style={{ color: p.color }}>{fmt(p.value)}</div>)}
    </div>
  );
};

function TxRow({ tx, onDel }) {
  const c = CATS[tx.category] || CATS.Other;
  return (
    <div className="txr">
      <div className="txic" style={{ background: c.bg }}>{c.ic}</div>
      <div className="txi">
        <div className="txn">{tx.title}</div>
        <div className="txm">{tx.category}{tx.desc ? " · " + tx.desc : ""}</div>
      </div>
      <div className="txr2">
        <div className="txa" style={{ color: tx.type === "income" ? "#16a34a" : "#dc2626" }}>
          {tx.type === "income" ? "+" : "−"}{fmt(tx.amount)}
        </div>
        <div className="txd">{tx.date}</div>
      </div>
      {onDel && <button className="txdel" onClick={() => onDel(tx.id)}>✕</button>}
    </div>
  );
}

function Toast({ msg }) {
  return <div className="toast">✓ {msg}</div>;
}

/* ── AUTH ── */
function Auth({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", pw: "", pw2: "" });
  const [err,  setErr]  = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const reset = () => { setErr(""); setForm({ name: "", email: "", pw: "", pw2: "" }); };

  const go = () => {
    setErr("");
    if (!form.email.trim() || !form.pw) { setErr("Fill in all required fields."); return; }
    if (!/\S+@\S+\.\S+/.test(form.email)) { setErr("Enter a valid email address."); return; }
    if (form.pw.length < 6) { setErr("Password must be at least 6 characters."); return; }
    if (mode === "register") {
      if (!form.name.trim()) { setErr("Enter your full name."); return; }
      if (form.pw !== form.pw2) { setErr("Passwords do not match."); return; }
    }
    setBusy(true);
    setTimeout(() => {
      const r = mode === "register"
        ? DB.register(form.name, form.email, form.pw)
        : DB.login(form.email, form.pw);
      if (!r.ok) { setErr(r.err); setBusy(false); return; }
      DB.setSession(r.user);
      onAuth(r.user);
    }, 350);
  };

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-icon">💰</div>
          <div className="auth-brand-name">Expense<span>Tracker</span></div>
        </div>
        <div className="auth-h">{mode === "login" ? "Welcome back." : "Get started."}</div>
        <div className="auth-sub">{mode === "login" ? "Sign in to your finance dashboard." : "Create your free account today."}</div>
        <div className="auth-tabs">
          <button className={"atab" + (mode === "login" ? " on" : "")} onClick={() => { setMode("login"); reset(); }}>Sign In</button>
          <button className={"atab" + (mode === "register" ? " on" : "")} onClick={() => { setMode("register"); reset(); }}>Register</button>
        </div>
        {err && <div className="err">⚠ {err}</div>}
        {mode === "register" && (
          <div className="fl"><label>Full Name</label><input placeholder="Rahul Sharma" value={form.name} onChange={e => set("name", e.target.value)} onKeyDown={e => e.key === "Enter" && go()} /></div>
        )}
        <div className="fl"><label>Email</label><input type="email" placeholder="you@example.com" value={form.email} onChange={e => set("email", e.target.value)} onKeyDown={e => e.key === "Enter" && go()} /></div>
        <div className="fl"><label>Password</label><input type="password" placeholder="Min 6 characters" value={form.pw} onChange={e => set("pw", e.target.value)} onKeyDown={e => e.key === "Enter" && go()} /></div>
        {mode === "register" && (
          <div className="fl"><label>Confirm Password</label><input type="password" placeholder="Re-enter password" value={form.pw2} onChange={e => set("pw2", e.target.value)} onKeyDown={e => e.key === "Enter" && go()} /></div>
        )}
        <button className="btn-main" onClick={go} disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Sign In →" : "Create Account →"}</button>
        <div className="auth-sw">
          {mode === "login"
            ? <>No account? <b onClick={() => { setMode("register"); reset(); }}>Sign up free</b></>
            : <>Have an account? <b onClick={() => { setMode("login"); reset(); }}>Sign in</b></>}
        </div>
      </div>
    </div>
  );
}

/* ── NAVBAR ── */
const PAGES = [
  { id: "dashboard", lb: "Dashboard"       },
  { id: "add",       lb: "Add Transaction" },
  { id: "history",   lb: "History"         },
  { id: "analytics", lb: "Analytics"       },
  { id: "balance",   lb: "Balance & Tips"  },
  { id: "profile",   lb: "Profile"         },
];

function Navbar({ user, page, setPage, onOut }) {
  return (
    <nav className="navbar">
      <div className="nb-brand" onClick={() => setPage("dashboard")}>
        <div className="nb-brand-icon">💰</div>
        <div className="nb-brand-name">Expense<span>Tracker</span></div>
      </div>
      <div className="nb-links">
        {PAGES.map(p => (
          <button
            key={p.id}
            className={"nb-btn" + (page === p.id ? " active" : "")}
            onClick={() => setPage(p.id)}
          >
            {p.lb}
          </button>
        ))}
      </div>
      <div className="nb-right">
        <span className="nb-uname">{user.name.split(" ")[0]}</span>
        <div className="nb-av">{user.name.charAt(0).toUpperCase()}</div>
        <button className="nb-out" onClick={onOut}>Sign Out</button>
      </div>
    </nav>
  );
}

/* ── DASHBOARD ── */
function Dashboard({ txs, user, setPage }) {
  const inc = txs.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const exp = txs.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const bal = inc - exp;
  const rt  = inc > 0 ? (bal / inc * 100) : 0;
  const hr  = new Date().getHours();
  const gr  = hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";

  const mMap = {};
  txs.forEach(t => {
    const k = MON[new Date(t.date).getMonth()];
    if (!mMap[k]) mMap[k] = { m: k, income: 0, expense: 0 };
    mMap[k][t.type] += t.amount;
  });
  const cd = MON.filter(m => mMap[m]).map(m => mMap[m]);
  const recent = [...txs].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);

  const stats = [
    { lb: "Net Balance",   val: fmt(bal), dot: "#2563eb", pill: bal >= 0 ? "pg" : "pr", pt: bal >= 0 ? "Positive" : "Negative" },
    { lb: "Total Income",  val: fmt(inc), dot: "#16a34a", pill: "pg",  pt: txs.filter(t => t.type === "income").length + " entries" },
    { lb: "Total Spent",   val: fmt(exp), dot: "#dc2626", pill: "pr",  pt: txs.filter(t => t.type === "expense").length + " entries" },
    { lb: "Savings Rate",  val: rt.toFixed(1) + "%", dot: "#ea580c", pill: rt >= 20 ? "pg" : rt > 0 ? "po" : "pm", pt: rt >= 20 ? "On track" : inc === 0 ? "No data" : "Below 20%" },
  ];

  if (txs.length === 0) return (
    <div className="pw">
      <div className="ph" style={{ animation: "FU .4s ease both" }}>
        <div className="pt">{gr}, {user.name.split(" ")[0]}.</div>
        <div className="ps">Your personal finance dashboard</div>
      </div>
      <div className="card" style={{ padding: "64px 40px", textAlign: "center", animation: "FU .4s ease .07s both" }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>💰</div>
        <div style={{ fontFamily: "var(--fd)", fontSize: 24, marginBottom: 10, letterSpacing: "-.3px" }}>Welcome! Start tracking your money.</div>
        <div style={{ color: "var(--mu)", fontSize: 14, maxWidth: 360, margin: "0 auto 24px", lineHeight: 1.6 }}>
          Add your first income or expense to see charts, insights, and saving tips here.
        </div>
        <button className="btn-sv" style={{ width: "auto", padding: "0 32px", margin: "0 auto" }} onClick={() => setPage("add")}>
          + Add First Transaction
        </button>
      </div>
    </div>
  );

  return (
    <div className="pw">
      <div className="ph" style={{ animation: "FU .4s ease both" }}>
        <div className="pt">{gr}, {user.name.split(" ")[0]}.</div>
        <div className="ps">Here's your financial overview</div>
      </div>
      <div className="g4">
        {stats.map((s, i) => (
          <div className="card sc" key={i} style={{ animation: `FU .4s ease ${i * .07}s both` }}>
            <div className="sc-lbl"><span className="sc-dot" style={{ background: s.dot }} />{s.lb}</div>
            <div className="sc-val">{s.val}</div>
            <span className={"pill " + s.pill}>{s.pt}</span>
          </div>
        ))}
      </div>
      <div className="g21">
        <div className="card cp" style={{ animation: "FU .4s ease .28s both" }}>
          <div className="sh">
            <div className="st">Income vs Expenses</div>
            <div className="sa" onClick={() => setPage("analytics")}>Full analytics →</div>
          </div>
          <div style={{ height: 230 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cd}>
                <defs>
                  <linearGradient id="gI" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#16a34a" stopOpacity={.18} />
                    <stop offset="100%" stopColor="#16a34a" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gE" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#dc2626" stopOpacity={.14} />
                    <stop offset="100%" stopColor="#dc2626" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                <XAxis dataKey="m" tick={{ fill: "#94a3b8", fontSize: 12, fontFamily: "Nunito" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "Nunito" }} axisLine={false} tickLine={false} width={68} tickFormatter={fmtk} />
                <Tooltip content={<CT />} />
                <Area type="monotone" dataKey="income"  stroke="#16a34a" strokeWidth={2} fill="url(#gI)" name="Income"   dot={false} activeDot={{ r: 5, fill: "#16a34a" }} />
                <Area type="monotone" dataKey="expense" stroke="#dc2626" strokeWidth={2} fill="url(#gE)" name="Expenses" dot={false} activeDot={{ r: 5, fill: "#dc2626" }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card cp" style={{ animation: "FU .4s ease .34s both" }}>
          <div className="sh">
            <div className="st">Recent Activity</div>
            <div className="sa" onClick={() => setPage("history")}>See all →</div>
          </div>
          <div className="txl" style={{ maxHeight: 290 }}>
            {recent.map(t => <TxRow key={t.id} tx={t} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── ADD TRANSACTION ── */
function Add({ onAdd, setPage }) {
  const [type, setType] = useState("expense");
  const [form, setForm] = useState({ title: "", amt: "", desc: "", cat: "Food", date: td() });
  const [err,  setErr]  = useState("");
  const [ok,   setOk]   = useState("");
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const switchType = t => { setType(t); set("cat", t === "income" ? "Salary" : "Food"); setErr(""); };

  const save = () => {
    setErr("");
    if (!form.title.trim())                    { setErr("Title is required."); return; }
    if (!form.amt || isNaN(+form.amt) || +form.amt <= 0) { setErr("Enter a valid amount greater than ₹0."); return; }
    if (!form.date)                            { setErr("Select a date."); return; }
    onAdd({ title: form.title.trim(), amount: parseFloat((+form.amt).toFixed(2)), desc: form.desc.trim(), category: form.cat, date: form.date, type });
    setForm({ title: "", amt: "", desc: "", cat: type === "income" ? "Salary" : "Food", date: td() });
    setOk("Transaction saved successfully!"); setTimeout(() => setOk(""), 2800);
  };

  return (
    <div className="pw">
      <div className="ph" style={{ animation: "FU .4s ease both" }}>
        <div className="pt">Add Transaction</div>
        <div className="ps">Record a new income or expense entry</div>
      </div>
      <div style={{ maxWidth: 600 }}>
        <div className="card cp" style={{ animation: "FU .4s ease .07s both" }}>
          <div className="tgl">
            <button className={"tb" + (type === "income" ? " ti" : "")} onClick={() => switchType("income")}>↑ Income</button>
            <button className={"tb" + (type === "expense" ? " te" : "")} onClick={() => switchType("expense")}>↓ Expense</button>
          </div>
          {err && <div className="err" style={{ marginBottom: 14 }}>⚠ {err}</div>}
          <div className="ff">
            <label>Title *</label>
            <input placeholder={type === "income" ? "e.g. Monthly Salary" : "e.g. Grocery Shopping"} value={form.title} onChange={e => set("title", e.target.value)} />
          </div>
          <div className="ff">
            <label>Amount (₹) *</label>
            <div className="aw">
              <span className="ap">₹</span>
              <input type="number" min="0" step="0.01" placeholder="0.00" value={form.amt} onChange={e => set("amt", e.target.value)} />
            </div>
          </div>
          <div className="ff">
            <label>Description</label>
            <textarea placeholder="Optional note…" value={form.desc} onChange={e => set("desc", e.target.value)} />
          </div>
          <div className="fg2">
            <div className="ff">
              <label>Category *</label>
              <select value={form.cat} onChange={e => set("cat", e.target.value)}>
                {(type === "income" ? INC : EXP).map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="ff">
              <label>Date *</label>
              <input type="date" value={form.date} onChange={e => set("date", e.target.value)} />
            </div>
          </div>
          <button className="btn-sv" onClick={save} disabled={!form.title.trim() || !form.amt || !form.date}>
            Save Transaction
          </button>
        </div>
      </div>
      {ok && <Toast msg={ok} />}
    </div>
  );
}

/* ── HISTORY ── */
function History({ txs, onDel }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [toast,  setToast]  = useState("");

  const del = id => { onDel(id); setToast("Transaction deleted."); setTimeout(() => setToast(""), 2200); };

  const list = txs
    .filter(t => filter === "all" || t.type === filter)
    .filter(t => !search.trim() || [t.title, t.category, t.desc || ""].join(" ").toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const inc = txs.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const exp = txs.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  return (
    <div className="pw">
      <div className="ph" style={{ animation: "FU .4s ease both" }}>
        <div className="pt">Transaction History</div>
        <div className="ps">All your recorded income and expenses</div>
      </div>
      {txs.length > 0 && (
        <div className="g3">
          {[
            { lb: "Total Records", val: txs.length,  dot: "#2563eb", pill: "pb", pt: "All time"    },
            { lb: "Total Income",  val: fmt(inc),     dot: "#16a34a", pill: "pg", pt: txs.filter(t => t.type === "income").length + " entries"  },
            { lb: "Total Spent",   val: fmt(exp),     dot: "#dc2626", pill: "pr", pt: txs.filter(t => t.type === "expense").length + " entries" },
          ].map((s, i) => (
            <div className="card sc" key={i} style={{ animation: `FU .4s ease ${i * .07}s both` }}>
              <div className="sc-lbl"><span className="sc-dot" style={{ background: s.dot }} />{s.lb}</div>
              <div className="sc-val">{s.val}</div>
              <span className={"pill " + s.pill}>{s.pt}</span>
            </div>
          ))}
        </div>
      )}
      <div className="card cp" style={{ animation: "FU .4s ease .2s both" }}>
        <div className="sh">
          <div className="st">All Transactions <span style={{ color: "var(--mu)", fontWeight: 400, fontSize: 14 }}>({list.length})</span></div>
        </div>
        <div className="swrap">
          <span className="sico">🔍</span>
          <input className="sinp" placeholder="Search title, category, description…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="ftabs">
          {[["all", "All"], ["income", "Income"], ["expense", "Expenses"]].map(([v, lb]) => (
            <button key={v} className={"ftab" + (filter === v ? " on" : "")} onClick={() => setFilter(v)}>{lb}</button>
          ))}
        </div>
        <div className="txl" style={{ maxHeight: 540 }}>
          {list.length === 0
            ? <div className="emp"><div className="emp-ic">{search ? "🔍" : "📋"}</div><div className="emp-t">{search ? "No results" : "No transactions yet"}</div><div className="emp-h">{search ? "Try different keywords." : "Add transactions to see them here."}</div></div>
            : list.map(t => <TxRow key={t.id} tx={t} onDel={del} />)}
        </div>
      </div>
      {toast && <Toast msg={toast} />}
    </div>
  );
}

/* ── ANALYTICS ── */
function Analytics({ txs }) {
  const inc = txs.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const exp = txs.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  const mMap = {};
  txs.forEach(t => {
    const k = MON[new Date(t.date).getMonth()];
    if (!mMap[k]) mMap[k] = { m: k, income: 0, expense: 0 };
    mMap[k][t.type] += t.amount;
  });
  const bd = MON.filter(m => mMap[m]).map(m => ({ ...mMap[m], net: mMap[m].income - mMap[m].expense }));

  const cMap = {};
  txs.filter(t => t.type === "expense").forEach(t => { cMap[t.category] = (cMap[t.category] || 0) + t.amount; });
  const pd = Object.entries(cMap).sort((a, b) => b[1] - a[1]).map(([n, v]) => ({ name: n, value: +v.toFixed(2) }));
  const PC = ["#2563eb","#16a34a","#dc2626","#ea580c","#7c3aed","#db2777","#0891b2","#64748b","#94a3b8"];

  if (txs.length === 0) return (
    <div className="pw">
      <div className="ph" style={{ animation: "FU .4s ease both" }}><div className="pt">Analytics</div><div className="ps">Visual breakdown of your finances</div></div>
      <div className="card" style={{ padding: "80px 40px" }}><div className="emp"><div className="emp-ic">📈</div><div className="emp-t">No data yet</div><div className="emp-h">Add transactions to see charts and analytics here.</div></div></div>
    </div>
  );

  return (
    <div className="pw">
      <div className="ph" style={{ animation: "FU .4s ease both" }}><div className="pt">Analytics</div><div className="ps">Visual breakdown of your finances</div></div>
      <div className="g3">
        {[
          { lb: "Total Earned",  val: fmt(inc),       dot: "#16a34a", pill: "pg", pt: txs.filter(t => t.type === "income").length + " transactions"  },
          { lb: "Total Spent",   val: fmt(exp),       dot: "#dc2626", pill: "pr", pt: txs.filter(t => t.type === "expense").length + " transactions" },
          { lb: "Net Savings",   val: fmt(inc - exp), dot: "#2563eb", pill: inc - exp >= 0 ? "pg" : "pr", pt: inc - exp >= 0 ? "Positive balance" : "Negative balance" },
        ].map((s, i) => (
          <div className="card sc" key={i} style={{ animation: `FU .4s ease ${i * .07}s both` }}>
            <div className="sc-lbl"><span className="sc-dot" style={{ background: s.dot }} />{s.lb}</div>
            <div className="sc-val">{s.val}</div>
            <span className={"pill " + s.pill}>{s.pt}</span>
          </div>
        ))}
      </div>
      <div className="card cp" style={{ marginBottom: 20, animation: "FU .4s ease .22s both" }}>
        <div className="sh"><div className="st">Monthly Income vs Expenses</div></div>
        <div style={{ height: 270 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={bd} barSize={20} barCategoryGap="32%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
              <XAxis dataKey="m" tick={{ fill: "#94a3b8", fontSize: 12, fontFamily: "Nunito" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "Nunito" }} axisLine={false} tickLine={false} width={68} tickFormatter={fmtk} />
              <Tooltip content={<CT />} />
              <Legend wrapperStyle={{ color: "#94a3b8", fontSize: 12, paddingTop: 12, fontFamily: "Nunito" }} />
              <Bar dataKey="income"  fill="#16a34a" radius={[6, 6, 0, 0]} name="Income"   />
              <Bar dataKey="expense" fill="#dc2626" radius={[6, 6, 0, 0]} name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="g2">
        <div className="card cp" style={{ animation: "FU .4s ease .3s both" }}>
          <div className="st" style={{ marginBottom: 14 }}>Net Wealth Trend</div>
          <div style={{ height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={bd}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                <XAxis dataKey="m" tick={{ fill: "#94a3b8", fontSize: 12, fontFamily: "Nunito" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "Nunito" }} axisLine={false} tickLine={false} width={68} tickFormatter={fmtk} />
                <Tooltip content={<CT />} />
                <Line type="monotone" dataKey="net" stroke="#2563eb" strokeWidth={2.5} dot={{ fill: "#2563eb", r: 4, strokeWidth: 0 }} activeDot={{ r: 6 }} name="Net" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card cp" style={{ animation: "FU .4s ease .36s both" }}>
          <div className="st" style={{ marginBottom: 14 }}>Expenses by Category</div>
          {pd.length > 0 ? (
            <div style={{ height: 220 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pd} cx="50%" cy="46%" innerRadius={48} outerRadius={84} paddingAngle={3} dataKey="value">
                    {pd.map((_, i) => <Cell key={i} fill={PC[i % PC.length]} stroke="transparent" />)}
                  </Pie>
                  <Tooltip formatter={v => fmt(v)} contentStyle={{ background: "white", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 12, fontFamily: "Nunito", fontSize: 13 }} />
                  <Legend wrapperStyle={{ color: "#94a3b8", fontSize: 12, fontFamily: "Nunito" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : <div className="emp" style={{ padding: "28px 0" }}><div className="emp-ic">🥧</div><div className="emp-t">No expense data</div></div>}
        </div>
      </div>
    </div>
  );
}

/* ── BALANCE & TIPS ── */
function Balance({ txs }) {
  const inc = txs.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const exp = txs.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const bal = inc - exp;
  const rt  = inc > 0 ? (bal / inc * 100) : 0;
  const cM  = {};
  txs.filter(t => t.type === "expense").forEach(t => { cM[t.category] = (cM[t.category] || 0) + t.amount; });
  const top = Object.entries(cM).sort((a, b) => b[1] - a[1]);

  if (txs.length === 0) return (
    <div className="pw">
      <div className="ph" style={{ animation: "FU .4s ease both" }}><div className="pt">Balance & Tips</div><div className="ps">Your net position and saving advice</div></div>
      <div className="card" style={{ padding: "80px 40px" }}><div className="emp"><div className="emp-ic">⚖️</div><div className="emp-t">No data yet</div><div className="emp-h">Add transactions to see your balance and personalised saving tips.</div></div></div>
    </div>
  );

  const tips = [];
  if (inc > 0 && cM["Food"] && cM["Food"] / inc > 0.12)
    tips.push({ ic: "🍱", st: "#ea580c", ib: "rgba(234,88,12,.1)", ep: "po", tt: "Cut Food Costs", bd: `Food takes ${((cM["Food"] / inc) * 100).toFixed(1)}% of income (${fmt(cM["Food"])}). Meal prepping and reducing restaurant visits can cut this by 25–35%.`, es: `Save ~${fmt(cM["Food"] * .3)}/mo` });
  if (cM["Entertainment"] && cM["Entertainment"] > 500)
    tips.push({ ic: "📱", st: "#7c3aed", ib: "rgba(124,58,237,.1)", ep: "pb", tt: "Audit Subscriptions", bd: `Entertainment is ${fmt(cM["Entertainment"])}. Cancel unused OTT and app subscriptions — most people have 3–4 forgotten ones.`, es: `Save ~${fmt(cM["Entertainment"] * .4)}/mo` });
  if (inc > 0 && cM["Transport"] && cM["Transport"] / inc > 0.07)
    tips.push({ ic: "🚌", st: "#2563eb", ib: "rgba(37,99,235,.1)", ep: "pb", tt: "Reduce Transport", bd: `Transport is ${fmt(cM["Transport"])} (${((cM["Transport"] / inc) * 100).toFixed(1)}% of income). Monthly passes, carpooling or combining trips can reduce this.`, es: `Save ~${fmt(cM["Transport"] * .25)}/mo` });
  if (cM["Shopping"] && cM["Shopping"] > 1000)
    tips.push({ ic: "🛒", st: "#dc2626", ib: "rgba(220,38,38,.1)", ep: "pr", tt: "48-Hour Rule", bd: `Shopping is ${fmt(cM["Shopping"])}. Wait 48 hours before any non-essential purchase — this eliminates ~35% of impulse buys.`, es: `Save ~${fmt(cM["Shopping"] * .35)}/mo` });
  if (inc > 0 && rt < 10)
    tips.push({ ic: "🏦", st: "#16a34a", ib: "rgba(22,163,74,.1)", ep: "pg", tt: "Start Saving Regularly", bd: `Savings rate is ${rt.toFixed(1)}%. Even automating ₹${Math.round(inc * .05).toLocaleString("en-IN")} per month to a savings account builds the habit fast.`, es: `Target ${fmt(inc * .2)}/mo` });
  else if (inc > 0 && rt < 20)
    tips.push({ ic: "📊", st: "#16a34a", ib: "rgba(22,163,74,.1)", ep: "pg", tt: "Boost Savings Rate", bd: `You're at ${rt.toFixed(1)}% — close to 20%. Reduce your top 2 spending categories by 10% this month to close the gap.`, es: `Gap: ${fmt(inc * .2 - bal)}/mo` });
  if (inc > 0 && cM["Bills"] && cM["Bills"] / inc > 0.15)
    tips.push({ ic: "⚡", st: "#ea580c", ib: "rgba(234,88,12,.1)", ep: "po", tt: "Negotiate Bills", bd: `Bills are ${fmt(cM["Bills"])}/month. Call your internet, insurance and utility providers — most offer unadvertised discounts.`, es: `Save ~${fmt(cM["Bills"] * .15)}/mo` });
  if (tips.length === 0)
    tips.push({ ic: "🌟", st: "#16a34a", ib: "rgba(22,163,74,.1)", ep: "pg", tt: "Great Financial Health!", bd: `Savings rate is ${rt.toFixed(1)}% — well managed! Consider SIPs, mutual funds or FDs to grow your surplus passively.`, es: "Keep it up!" });

  return (
    <div className="pw">
      <div className="ph" style={{ animation: "FU .4s ease both" }}><div className="pt">Balance & Tips</div><div className="ps">Your net position and personalised saving advice</div></div>
      <div className="bh">
        <div className="bhl">Current Net Balance</div>
        <div className="bha">{fmt(bal)}</div>
        <div className="bhr">
          <div className="bhi"><div className="bhd" style={{ background: "rgba(255,255,255,.55)" }} /> Income: {fmt(inc)}</div>
          <div className="bhi"><div className="bhd" style={{ background: "rgba(255,255,255,.35)" }} /> Spent: {fmt(exp)}</div>
          <div className="bhi"><div className="bhd" style={{ background: "rgba(255,255,255,.25)" }} /> Savings: {rt.toFixed(1)}%</div>
        </div>
      </div>
      <div className="g2" style={{ alignItems: "start" }}>
        <div className="card cp" style={{ animation: "FU .4s ease .1s both" }}>
          <div className="st" style={{ marginBottom: 18 }}>Spending Breakdown</div>
          {top.length > 0 ? top.map(([cat, amt]) => {
            const pct = exp > 0 ? (amt / exp * 100) : 0;
            const c   = CATS[cat] || CATS.Other;
            return (
              <div className="pri" key={cat}>
                <div className="prh">
                  <div className="prn">{c.ic} {cat}</div>
                  <div className="prv">{fmt(amt)} <span style={{ color: "var(--mu)", fontWeight: 400, fontSize: 12 }}>({pct.toFixed(1)}%)</span></div>
                </div>
                <div className="prt"><div className="prf" style={{ width: pct + "%", background: `linear-gradient(90deg,${c.cl},${c.cl}99)` }} /></div>
              </div>
            );
          }) : <div className="emp" style={{ padding: "28px 0" }}><div className="emp-ic">📋</div><div className="emp-t">No expense data</div></div>}
          {inc > 0 && (
            <div style={{ marginTop: 20, paddingTop: 20, borderTop: "1px solid var(--border)" }}>
              <div className="prh">
                <div className="prn">💚 Savings Goal (20%)</div>
                <div className="prv" style={{ color: rt >= 20 ? "var(--green)" : "var(--mu)" }}>{rt.toFixed(1)}%</div>
              </div>
              <div className="prt"><div className="prf" style={{ width: Math.min(rt / 20 * 100, 100) + "%", background: "linear-gradient(90deg,#16a34a,#00c97a)" }} /></div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--mu)", marginTop: 5 }}>
                <span>0%</span>
                <span style={{ color: rt >= 20 ? "var(--green)" : "var(--mu)" }}>{rt.toFixed(1)}% / 20% goal {rt >= 20 ? "✓" : ""}</span>
              </div>
            </div>
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontFamily: "var(--fd)", fontSize: 20, letterSpacing: "-.3px", animation: "FU .4s ease .14s both" }}>Cost Minimisation Tips</div>
          <div style={{ fontSize: 13, color: "var(--mu)", marginBottom: 4, animation: "FU .4s ease .17s both" }}>Based on your actual spending data</div>
          {tips.map((tip, i) => (
            <div className="tc" key={i} style={{ animationDelay: .2 + i * .08 + "s" }}>
              <div className="tcs" style={{ background: tip.st }} />
              <div className="tci" style={{ background: tip.ib }}>{tip.ic}</div>
              <div className="tct">{tip.tt}</div>
              <div className="tcb">{tip.bd}</div>
              <span className={"tce pill " + tip.ep}>{tip.es}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── PROFILE ── */
function Profile({ user, txs, onName, onClear, onDel }) {
  const [editing, setEditing] = useState(false);
  const [name,    setName]    = useState(user.name);
  const [toast,   setToast]   = useState("");
  const [conf,    setConf]    = useState("");
  const inc = txs.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const exp = txs.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const joined = (() => { try { return new Date(DB.users()[user.email]?.at).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" }); } catch { return "—"; } })();

  const saveName = () => {
    if (!name.trim()) return;
    onName(name.trim()); setEditing(false);
    setToast("Name updated!"); setTimeout(() => setToast(""), 2200);
  };

  return (
    <div className="pw">
      <div className="ph" style={{ animation: "FU .4s ease both" }}><div className="pt">Profile & Settings</div><div className="ps">Manage your account</div></div>
      <div className="phero">
        <div className="pav">{user.name.charAt(0).toUpperCase()}</div>
        {editing ? (
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
            <input value={name} onChange={e => setName(e.target.value)} onKeyDown={e => e.key === "Enter" && saveName()} style={{ height: 38, background: "rgba(255,255,255,.14)", border: "1.5px solid rgba(255,255,255,.28)", borderRadius: 9, padding: "0 13px", color: "#fff", fontFamily: "var(--fn)", fontSize: 15, fontWeight: 700, outline: "none", width: 210 }} />
            <button onClick={saveName} style={{ height: 38, padding: "0 16px", background: "rgba(255,255,255,.18)", border: "1.5px solid rgba(255,255,255,.28)", borderRadius: 9, color: "#fff", fontFamily: "var(--fn)", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Save</button>
            <button onClick={() => { setEditing(false); setName(user.name); }} style={{ height: 38, padding: "0 12px", background: "transparent", border: "1.5px solid rgba(255,255,255,.18)", borderRadius: 9, color: "rgba(255,255,255,.7)", fontFamily: "var(--fn)", fontSize: 13, cursor: "pointer" }}>Cancel</button>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <div className="pnm">{user.name}</div>
            <button onClick={() => setEditing(true)} style={{ height: 28, padding: "0 11px", background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 7, color: "rgba(255,255,255,.8)", fontFamily: "var(--fn)", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>Edit</button>
          </div>
        )}
        <div className="pem">{user.email}</div>
        <div style={{ marginTop: 5, fontSize: 12, opacity: .45 }}>Member since {joined}</div>
      </div>
      <div className="pst" style={{ marginBottom: 22 }}>
        {[
          { lb: "Total Transactions", val: txs.length,  sub: "All time",     cl: "#2563eb" },
          { lb: "Total Income",       val: fmt(inc),     sub: txs.filter(t => t.type === "income").length + " entries",  cl: "#16a34a" },
          { lb: "Total Expenses",     val: fmt(exp),     sub: txs.filter(t => t.type === "expense").length + " entries", cl: "#dc2626" },
        ].map((s, i) => (
          <div className="ps2" key={i} style={{ animation: `FU .4s ease ${i * .07}s both` }}>
            <div className="psl" style={{ color: s.cl }}>{s.lb}</div>
            <div className="psv">{s.val}</div>
            <div className="pss">{s.sub}</div>
          </div>
        ))}
      </div>
      <div className="card cp" style={{ animation: "FU .4s ease .26s both" }}>
        <div className="st" style={{ marginBottom: 5 }}>Account Actions</div>
        <div style={{ fontSize: 13, color: "var(--mu)", marginBottom: 18 }}>These actions are permanent and cannot be undone.</div>
        <div className="dz">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {conf === "clear" ? (
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <span style={{ fontSize: 14, color: "var(--red)", fontWeight: 600 }}>⚠ Delete all {txs.length} transactions? Cannot be undone.</span>
                <button className="btn-d" onClick={() => { onClear(); setConf(""); setToast("All transactions deleted."); setTimeout(() => setToast(""), 2200); }}>Yes, delete all</button>
                <button onClick={() => setConf("")} style={{ height: 42, padding: "0 16px", background: "transparent", border: "1.5px solid var(--border)", borderRadius: 9, fontFamily: "var(--fn)", fontSize: 13, cursor: "pointer", color: "var(--mu)" }}>Cancel</button>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                <div><div style={{ fontSize: 14, fontWeight: 700, marginBottom: 2 }}>Clear All Transactions</div><div style={{ fontSize: 13, color: "var(--mu)" }}>Permanently delete all transaction records.</div></div>
                <button className="btn-d" onClick={() => setConf("clear")} disabled={txs.length === 0}>Clear Transactions</button>
              </div>
            )}
            <div style={{ height: 1, background: "rgba(220,38,38,.12)" }} />
            {conf === "delete" ? (
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <span style={{ fontSize: 14, color: "var(--red)", fontWeight: 600 }}>⚠ Permanently delete your account and all data?</span>
                <button className="btn-d" onClick={() => { onDel(); setConf(""); }}>Yes, delete account</button>
                <button onClick={() => setConf("")} style={{ height: 42, padding: "0 16px", background: "transparent", border: "1.5px solid var(--border)", borderRadius: 9, fontFamily: "var(--fn)", fontSize: 13, cursor: "pointer", color: "var(--mu)" }}>Cancel</button>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                <div><div style={{ fontSize: 14, fontWeight: 700, marginBottom: 2 }}>Delete Account</div><div style={{ fontSize: 13, color: "var(--mu)" }}>Remove your account and all data permanently.</div></div>
                <button className="btn-d" onClick={() => setConf("delete")}>Delete Account</button>
              </div>
            )}
          </div>
        </div>
      </div>
      {toast && <Toast msg={toast} />}
    </div>
  );
}

/* ── ROOT ── */
export default function App() {
  const [user, setUser] = useState(() => DB.session());
  const [txs,  setTxs]  = useState([]);
  const [page, setPage] = useState("dashboard");

  useEffect(() => { if (user) setTxs(DB.txs(user.id)); }, [user]);

  const auth    = u  => { setUser(u); setTxs(DB.txs(u.id)); setPage("dashboard"); };
  const logout  = () => { DB.clearSession(); setUser(null); setTxs([]); setPage("dashboard"); };
  const addTx   = tx => { const t = DB.addTx(user.id, tx); setTxs(p => [t, ...p]); };
  const delTx   = id => { DB.delTx(user.id, id); setTxs(p => p.filter(t => t.id !== id)); };
  const updName = n  => { DB.updateName(user.email, n); const u = { ...user, name: n }; setUser(u); DB.setSession(u); };
  const clrData = () => { DB.clearTxs(user.id); setTxs([]); };
  const delAcct = () => { DB.deleteAccount(user.email); DB.clearSession(); setUser(null); setTxs([]); };

  if (!user) return <Auth onAuth={auth} />;

  return (
    <>
      <Navbar user={user} page={page} setPage={setPage} onOut={logout} />
      {page === "dashboard" && <Dashboard txs={txs} user={user} setPage={setPage} />}
      {page === "add"       && <Add       onAdd={addTx} setPage={setPage} />}
      {page === "history"   && <History   txs={txs} onDel={delTx} />}
      {page === "analytics" && <Analytics txs={txs} />}
      {page === "balance"   && <Balance   txs={txs} />}
      {page === "profile"   && <Profile   user={user} txs={txs} onName={updName} onClear={clrData} onDel={delAcct} />}
    </>
  );
}
