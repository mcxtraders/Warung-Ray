"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownLeft, ArrowRight, BadgeCheck, Bell, ChevronDown, CircleHelp,
  Gamepad2, Gift, LayoutDashboard, LogIn, LogOut, Menu, Plus, Search,
  ShieldCheck, ShoppingBag, Sparkles, Wallet, X, Zap
} from "lucide-react";

type Product = { id: number; name: string; category: string; price: number; tag?: string; icon: string };
type Banner = { title: string; subtitle: string; accent: string };

const initialProducts: Product[] = [
  { id: 1, name: "Mobile Legends", category: "Game Top Up", price: 15000, tag: "Popular", icon: "⚔️" },
  { id: 2, name: "Free Fire", category: "Game Top Up", price: 12000, tag: "Best seller", icon: "🔥" },
  { id: 3, name: "PUBG Mobile", category: "Game Top Up", price: 18000, icon: "🎯" },
  { id: 4, name: "Steam Wallet", category: "Gift Card", price: 50000, icon: "🎮" },
  { id: 5, name: "PlayStation Plus", category: "Subscription", price: 99000, icon: "🕹️" },
  { id: 6, name: "Xbox Game Pass", category: "Subscription", price: 89000, icon: "🟩" }
];

const initialBanner: Banner = {
  title: "Your next level starts here.",
  subtitle: "Top up game favoritmu, cepat dan praktis pakai Raycoin.",
  accent: "#a78bfa"
};

const money = (value: number) => new Intl.NumberFormat("id-ID", {
  style: "currency", currency: "IDR", maximumFractionDigits: 0
}).format(value);

export default function Home() {
  const [products, setProducts] = useState(initialProducts);
  const [banner, setBanner] = useState(initialBanner);
  const [balance, setBalance] = useState(125000);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [user, setUser] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginName, setLoginName] = useState("");
  const [adminOpen, setAdminOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: "", price: "15000", category: "Game Top Up" });
  const [notice, setNotice] = useState("Mode simulasi aktif — tidak ada transaksi uang sungguhan.");

  const filtered = useMemo(() => products.filter(p =>
    (category === "Semua" || p.category === category) &&
    p.name.toLowerCase().includes(query.toLowerCase())
  ), [products, category, query]);

  function signIn() {
    if (!loginName.trim()) return;
    setUser(loginName.trim());
    setLoginOpen(false);
    setLoginName("");
    setNotice("Login demo berhasil. Akun belum disimpan ke server.");
  }

  function buy(product: Product) {
    if (!user) {
      setNotice("Login demo terlebih dahulu untuk mencoba checkout.");
      setLoginOpen(true);
      return;
    }
    if (balance < product.price) {
      setNotice("Raycoin tidak cukup. Gunakan tombol + RC untuk simulasi isi saldo.");
      return;
    }
    setBalance(v => v - product.price);
    setNotice(`Checkout simulasi ${product.name} berhasil. Saldo demo dipotong ${money(product.price)}.`);
  }

  function addProduct() {
    if (!newProduct.name.trim() || Number(newProduct.price) <= 0) return;
    setProducts(v => [...v, {
      id: Date.now(), name: newProduct.name.trim(), category: newProduct.category,
      price: Number(newProduct.price), icon: "✨"
    }]);
    setNewProduct({ name: "", price: "15000", category: "Game Top Up" });
    setNotice("Produk demo berhasil ditambahkan.");
  }

  return (
    <main className="shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar glass">
        <a className="brand" href="#"><span className="brand-mark"><Zap size={19} fill="currentColor" /></span><span>warung<span className="brand-accent">-ray</span></span></a>
        <nav className="nav-links"><a className="active" href="#store">Store</a><a href="#categories">Kategori</a><a href="#how">Cara kerja</a></nav>
        <div className="top-actions">
          <button className="icon-btn" aria-label="Notifikasi" onClick={() => setNotice("Belum ada notifikasi baru.")}><Bell size={18} /></button>
          {user ? <button className="user-pill" onClick={() => setAdminOpen(v => !v)}><span className="avatar">{user.slice(0,1).toUpperCase()}</span>{user}<ChevronDown size={14}/></button> : <button className="glass-btn small" onClick={() => setLoginOpen(true)}><LogIn size={15}/> Masuk</button>}
        </div>
      </header>

      <div className="demo-strip"><span className="pulse-dot"/> SIMULATION MODE <span>•</span> Semua saldo dan checkout hanya data demo</div>

      <section className="hero" style={{ "--hero-accent": banner.accent } as React.CSSProperties}>
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14}/> DIGITAL GOODS, SIMPLIFIED</div>
          <h1>{banner.title.split(" ").slice(0, -2).join(" ")} <span>{banner.title.split(" ").slice(-2).join(" ")}</span></h1>
          <p>{banner.subtitle}</p>
          <div className="hero-actions"><a className="primary-btn" href="#store">Explore store <ArrowRight size={17}/></a><button className="glass-btn" onClick={() => setNotice("Raycoin adalah saldo simulasi untuk checkout demo.")}>Tentang Raycoin</button></div>
          <div className="hero-proof"><span><BadgeCheck size={15}/> Instant demo checkout</span><span><ShieldCheck size={15}/> Simulasi aman</span></div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="ray-card glass"><div className="ray-card-top"><span>WARUNG-RAY</span><Sparkles size={17}/></div><div className="ray-symbol">R<span>✦</span></div><div className="ray-card-bottom"><span>RAYCOIN</span><strong>RC / DIGITAL</strong></div></div>
          <div className="float-chip chip-one"><Zap size={15}/> Fast checkout</div><div className="float-chip chip-two"><Gamepad2 size={16}/> Game credits</div>
        </div>
      </section>

      <section className="wallet-row">
        <div className="wallet-card glass"><div className="wallet-icon"><Wallet size={20}/></div><div><span className="muted">Raycoin balance</span><strong>{balance.toLocaleString("id-ID")} <small>RC</small></strong><span className="wallet-note">Demo balance · 1 RC = Rp1</span></div><button className="add-btn" onClick={() => {setBalance(v => v + 50000); setNotice("50.000 RC demo berhasil ditambahkan.");}}><Plus size={17}/> Add RC</button></div>
        <div className="wallet-side"><div className="mini-stat"><span>Products</span><strong>{products.length.toString().padStart(2,"0")}</strong></div><div className="mini-stat"><span>Categories</span><strong>03</strong></div><div className="mini-stat"><span>Platform</span><strong>24/7</strong></div></div>
      </section>

      <section id="store" className="store-section">
        <div className="section-heading"><div><div className="eyebrow">PICK YOUR NEXT</div><h2>Explore the <span>store.</span></h2><p>Top up, subscription, dan gift card dalam satu tempat.</p></div><div className="search-box glass"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Cari produk..." /></div></div>
        <div id="categories" className="filters">{["Semua","Game Top Up","Subscription","Gift Card"].map(c => <button key={c} onClick={() => setCategory(c)} className={category === c ? "filter active-filter" : "filter"}>{c}</button>)}</div>
        <div className="product-grid">{filtered.map(product => <article className="product-card glass" key={product.id}><div className="product-top"><span className="product-icon">{product.icon}</span>{product.tag && <span className="tag">{product.tag}</span>}<button className="more-btn" aria-label="Detail produk" onClick={() => setNotice(`${product.name} · ${product.category} · ${money(product.price)}`)}>•••</button></div><div className="product-info"><span className="muted">{product.category}</span><h3>{product.name}</h3><div className="product-bottom"><div><span className="muted price-label">Mulai dari</span><strong>{money(product.price)}</strong></div><button className="buy-btn" onClick={() => buy(product)}><ShoppingBag size={15}/> Beli</button></div></div></article>)}</div>
        {filtered.length === 0 && <div className="empty-state">Produk tidak ditemukan. Coba kata kunci lain.</div>}
      </section>

      <section id="how" className="bottom-banner glass"><div className="bottom-icon"><Gift size={22}/></div><div><h3>Ready for your next top-up?</h3><p>Pengalaman belanja digital yang simpel, satu saldo untuk semua.</p></div><a className="glass-btn" href="#store">Browse products <ArrowRight size={16}/></a></section>

      <footer><a className="brand" href="#"><span className="brand-mark"><Zap size={16} fill="currentColor"/></span>warung<span className="brand-accent">-ray</span></a><span>© 2026 Warung-Ray · Built for gamers.</span><span className="footer-status"><span className="pulse-dot"/> All systems demo</span></footer>

      {notice && <div className="toast" role="status"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Tutup"><X size={15}/></button></div>}

      {loginOpen && <div className="modal-backdrop" onClick={() => setLoginOpen(false)}><div className="modal glass" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setLoginOpen(false)}><X size={18}/></button><div className="modal-icon"><LogIn size={22}/></div><div className="eyebrow">WELCOME BACK</div><h2>Masuk ke Warung-Ray</h2><p>Login ini hanya simulasi lokal, belum membuat akun sungguhan.</p><label>Nama akun<input value={loginName} onChange={e => setLoginName(e.target.value)} placeholder="Contoh: player01" onKeyDown={e => e.key === "Enter" && signIn()}/></label><button className="primary-btn full" onClick={signIn}>Masuk demo <ArrowRight size={16}/></button></div></div>}

      {adminOpen && <div className="modal-backdrop" onClick={() => setAdminOpen(false)}><div className="modal glass admin-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setAdminOpen(false)}><X size={18}/></button><div className="eyebrow">DEMO CONTROL PANEL</div><h2>Store management</h2><p>Panel ini terbuka untuk preview UI saja. Hak akses Owner/Admin belum diterapkan di server.</p><div className="admin-field"><label>Banner title<input value={banner.title} onChange={e => setBanner(v => ({...v,title:e.target.value}))}/></label><label>Banner subtitle<input value={banner.subtitle} onChange={e => setBanner(v => ({...v,subtitle:e.target.value}))}/></label></div><div className="admin-divider"/><h3><LayoutDashboard size={17}/> Add product</h3><div className="admin-field"><label>Nama produk<input value={newProduct.name} onChange={e => setNewProduct(v => ({...v,name:e.target.value}))} placeholder="Nama produk"/></label><label>Harga (IDR)<input type="number" min="1" value={newProduct.price} onChange={e => setNewProduct(v => ({...v,price:e.target.value}))}/></label><label>Kategori<select value={newProduct.category} onChange={e => setNewProduct(v => ({...v,category:e.target.value}))}><option>Game Top Up</option><option>Subscription</option><option>Gift Card</option></select></label></div><button className="primary-btn full" onClick={addProduct}><Plus size={16}/> Tambahkan produk demo</button><button className="logout-btn" onClick={() => {setUser("");setAdminOpen(false);setNotice("Keluar dari akun demo.");}}><LogOut size={15}/> Keluar akun demo</button></div></div>}

      <div className="mobile-menu"><Menu size={19}/><span>WARUNG-RAY</span><button onClick={() => setLoginOpen(true)}><LogIn size={18}/></button></div>
    </main>
  );
}
