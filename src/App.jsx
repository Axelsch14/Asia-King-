import { useState, useEffect } from 'react';

/* ── CONFIG ── */
const CONFIG = {
  name: 'Asia King',
  tagline: 'Buffet Asiatique à Volonté',
  address: '13 Rue d\'Estienne d\'Orves, 92270 Bois-Colombes',
  phone: '01 47 81 20 89',
  phoneLink: 'tel:0147812089',
  googleMaps: 'https://maps.google.com/?q=13+Rue+d+Estienne+d+Orves+92270+Bois-Colombes',
  hours: [
    { day: 'Mardi – Vendredi', midi: '12h00 – 14h30', soir: '19h00 – 22h30' },
    { day: 'Samedi – Dimanche', midi: '12h00 – 14h30', soir: '19h00 – 22h30' },
    { day: 'Lundi', midi: 'Fermé', soir: '' },
  ],
};

/* ── TARIFS BUFFET ── */
const TARIFS = [
  {
    moment: 'Midi — Semaine',
    detail: 'Du mardi au vendredi midi (hors jours fériés)',
    adulte: '16,90€',
    enfant10: '10,90€',
    enfant5: '5,90€',
    emoji: '🌤️',
  },
  {
    moment: 'Midi — Samedi',
    detail: 'Le samedi midi (hors jours fériés)',
    adulte: '19,90€',
    enfant10: '10,90€',
    enfant5: '5,90€',
    emoji: '🌅',
  },
  {
    moment: 'Le Soir',
    detail: 'Tous les soirs, dimanche midi et jours fériés',
    adulte: '22,90€',
    enfant10: '13,90€',
    enfant5: '7,90€',
    emoji: '🌙',
    highlight: true,
  },
];

/* ── MENU À LA CARTE ── */
const MENU = {
  'Entrées': [
    { code: 'E1', name: 'Salade de choux', price: '2,00€' },
    { code: 'E2', name: 'Soupe miso', price: '2,00€' },
    { code: 'E3', name: 'Riz blanc', price: '2,00€' },
    { code: 'E4', name: 'Riz vinaigré', price: '2,20€' },
    { code: 'E5', name: 'Edamame', price: '3,50€' },
    { code: 'E6', name: 'Salade d\'algue', price: '4,00€' },
    { code: 'E7', name: 'Salade (tomate, concombre, saumon, avocat, maïs)', price: '7,50€' },
    { code: 'E8', name: 'Salade (tomate, concombre, crevette, avocat, maïs)', price: '7,50€' },
    { code: 'E9', name: 'Calamar (6ps)', price: '6,00€' },
    { code: 'E10', name: 'Nêm crevette (4ps)', price: '5,50€' },
    { code: 'E11', name: 'Nêm poulet (4ps)', price: '5,00€' },
    { code: 'E12', name: 'Raviolis poulet grillé (6ps)', price: '6,00€' },
    { code: 'E13', name: 'Samoussa au bœuf (4ps)', price: '5,50€' },
    { code: 'E14', name: 'Crevettes panées (4ps)', price: '6,00€' },
    { code: 'E15', name: 'Raviolis aux crevettes (4ps)', price: '4,00€' },
    { code: 'E16', name: 'Bouchée aux crevette ou bœuf (4ps)', price: '4,00€' },
    { code: 'E17', name: 'Riz cantonais', price: '5,00€' },
    { code: 'E18', name: 'Nouilles sauté aux légumes', price: '5,80€' },
    { code: 'E19', name: 'Nouilles sauté au poulet', price: '7,80€' },
    { code: 'E20', name: 'Nouilles sauté aux crevettes', price: '7,80€' },
  ],
  'Maki & Sushi': [
    { code: 'K1', name: 'Maki Saumon (6ps)', price: '3,50€' },
    { code: 'K2', name: 'Maki Thon (6ps)', price: '4,00€' },
    { code: 'K3', name: 'Maki Radis mariné (6ps)', price: '3,50€' },
    { code: 'K4', name: 'Maki Concombre (6ps)', price: '3,50€' },
    { code: 'K5', name: 'Maki Avocat (6ps)', price: '3,50€' },
    { code: 'K6', name: 'Maki Cheese (6ps)', price: '3,50€' },
    { code: 'K7', name: 'Maki Saumon cheese (6ps)', price: '4,00€' },
    { code: 'K8', name: 'Maki Thon cuit (6ps)', price: '3,90€' },
    { code: 'CA1', name: 'California Saumon avocat (6ps)', price: '5,00€' },
    { code: 'CA2', name: 'California Thon avocat (6ps)', price: '5,00€' },
    { code: 'CA3', name: 'California Thon cuit avocat (6ps)', price: '5,00€' },
    { code: 'CA4', name: 'California Saumon cheese (6ps)', price: '5,00€' },
    { code: 'CA5', name: 'California Surimi avocat (6ps)', price: '5,00€' },
    { code: 'CA6', name: 'California Avocat concombre (6ps)', price: '5,00€' },
    { code: 'CA7', name: 'California Tempura crevette (6ps)', price: '6,00€' },
    { code: 'CR1', name: 'Croustillant Saumon avocat (6ps)', price: '5,50€' },
    { code: 'CR2', name: 'Croustillant Saumon cheese (6ps)', price: '5,50€' },
    { code: 'CR3', name: 'Croustillant Thon cuit avocat (6ps)', price: '5,50€' },
    { code: 'CR4', name: 'Croustillant Cheese avocat (6ps)', price: '5,50€' },
    { code: 'MS1', name: 'Caterpillar roll — Tempura crevette, avocat', price: '9,80€' },
  ],
  'Menus Composés': [
    { code: '', name: '2 numéros au choix (avec soupe, salade, riz)', price: '11,90€' },
    { code: '', name: '3 numéros au choix (avec soupe, salade, riz)', price: '15,90€' },
    { code: 'M9', name: 'Menu 9 — 1 soupe, 1 salade, 10 sushi saumon', price: '13,90€' },
    { code: 'M10', name: 'Menu 10 — 1 soupe, 1 salade, 4 sushi saumon, 4 sushi thon', price: '12,90€' },
    { code: 'M11', name: 'Menu 11 — 1 soupe, 1 salade, 8 futomaki ou 8 futo california', price: '12,90€' },
    { code: 'M12', name: 'Menu 12 — 1 soupe, 1 salade, 1 riz, 6 maki saumon, 4 sushi, 6 sashimi saumon', price: '14,90€' },
    { code: 'M13', name: 'Menu 13 — 1 soupe, 1 salade, 6 printemps avocat saumon, 3 sashimi saumon, 4 sushi saumon', price: '13,90€' },
    { code: 'M14', name: 'Menu 14 — 1 soupe, 1 salade, 6 las vegas saumon avocat, 4 sushi saumon', price: '12,90€' },
    { code: 'M15', name: 'Menu 15 — 1 soupe, 1 salade, 1 riz, 12 sashimi assortis, 4 sushi (2 saumon, 1 thon, 1 daurade)', price: '16,90€' },
    { code: 'M16', name: 'Menu 16 — 1 soupe, 1 salade, 1 riz, 12 sashimi saumon', price: '13,90€' },
    { code: 'M17', name: 'Menu 17 — 1 soupe, 1 salade, 1 riz, 15 sashimi assortiment', price: '16,90€' },
    { code: 'M18', name: 'Menu 18 — 1 soupe, 1 salade, 1 riz, 24 sashimi assortiment', price: '19,90€' },
  ],
};

/* ── SHARED STYLES ── */
const S = {
  maxW: { maxWidth: 1160, margin: '0 auto', padding: '0 24px' },
  label: { fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--red)', marginBottom: 10, fontWeight: 500 },
  h2: { fontFamily: 'var(--serif)', fontSize: 'clamp(30px, 5vw, 48px)', fontWeight: 400, lineHeight: 1.15, marginBottom: 16 },
};

/* ── NAV ── */
function Nav({ scrolled }) {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
      background: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <div style={{ ...S.maxW, display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 66 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 22 }}>👑</span>
          <span style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 600, color: 'var(--red)' }}>Asia King</span>
        </div>
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {[['tarifs', 'Tarifs'], ['menu', 'Carte'], ['histoire', 'Le restaurant']].map(([id, label]) => (
            <button key={id} onClick={() => go(id)} style={{ background: 'none', border: 'none', fontSize: 13, color: 'var(--text-secondary)', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = 'var(--red)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
            >{label}</button>
          ))}
          <a href={CONFIG.phoneLink} style={{
            background: 'var(--red)', color: 'white', border: 'none',
            padding: '9px 18px', borderRadius: 4, fontSize: 13, fontWeight: 500,
            textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6,
          }}>📞 Réserver</a>
        </div>
      </div>
    </nav>
  );
}

/* ── HERO ── */
function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0D0D0D 0%, #1a0505 50%, #0D0D0D 100%)',
      display: 'flex', alignItems: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative circles */}
      <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', border: '1px solid rgba(192,57,43,0.1)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
      <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', border: '1px solid rgba(192,57,43,0.15)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
      <div style={{ position: 'absolute', width: 200, height: 200, borderRadius: '50%', background: 'rgba(192,57,43,0.05)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />

      {/* Japanese pattern subtle */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(192,57,43,0.03) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div style={{ ...S.maxW, width: '100%', position: 'relative', paddingTop: 120, paddingBottom: 80, textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(192,57,43,0.15)', border: '1px solid rgba(192,57,43,0.3)', borderRadius: 20, padding: '6px 16px', marginBottom: 36 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', letterSpacing: 0.5 }}>Ouvert 6j/7 · Bois-Colombes</span>
        </div>

        <div style={{ fontSize: 64, marginBottom: 20 }}>👑</div>

        <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(52px, 10vw, 100px)', fontWeight: 600, color: 'white', lineHeight: 1, marginBottom: 16, letterSpacing: -2 }}>
          Asia King
        </h1>

        <p style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(18px, 3vw, 26px)', color: 'var(--red-light)', fontStyle: 'italic', marginBottom: 12 }}>
          Buffet Asiatique à Volonté
        </p>

        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.45)', marginBottom: 52, lineHeight: 1.8 }}>
          Sushis · Makis · Woks · Brochettes · Nêms<br />
          {CONFIG.address}
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => document.getElementById('tarifs')?.scrollIntoView({ behavior: 'smooth' })} style={{
            background: 'var(--red)', color: 'white', border: 'none',
            padding: '14px 32px', borderRadius: 4, fontSize: 14, fontWeight: 500,
            transition: 'background 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--red-dark)'}
            onMouseLeave={e => e.currentTarget.style.background = 'var(--red)'}
          >Voir les tarifs</button>
          <a href={CONFIG.phoneLink} style={{
            background: 'transparent', color: 'white',
            border: '1px solid rgba(255,255,255,0.25)',
            padding: '14px 32px', borderRadius: 4, fontSize: 14,
            textDecoration: 'none', display: 'inline-block',
            transition: 'border-color 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'}
          >📞 {CONFIG.phone}</a>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 48, justifyContent: 'center', marginTop: 72, paddingTop: 48, borderTop: '1px solid rgba(255,255,255,0.08)', flexWrap: 'wrap' }}>
          {[['6j/7', 'Ouvert toute la semaine'], ['À volonté', 'Buffet sans limite'], ['Famille', 'Tarifs enfants adaptés']].map(([val, label]) => (
            <div key={val} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 26, color: 'var(--gold-light)', fontWeight: 600 }}>{val}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 6 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── TARIFS ── */
function Tarifs() {
  return (
    <section id="tarifs" style={{ padding: '96px 24px', background: 'var(--off-white)' }}>
      <div style={S.maxW}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <p style={S.label}>Buffet à volonté</p>
          <h2 style={{ ...S.h2, marginBottom: 8 }}>Nos <em>tarifs</em></h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto' }}>
            Attention : les plats non consommés seront facturés au prix à la carte, afin d'éviter tout gaspillage.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginBottom: 40 }}>
          {TARIFS.map(({ moment, detail, adulte, enfant10, enfant5, emoji, highlight }) => (
            <div key={moment} style={{
              background: highlight ? 'var(--red)' : 'white',
              border: highlight ? 'none' : '1px solid var(--border)',
              borderRadius: 8, padding: '2rem',
              boxShadow: highlight ? '0 8px 32px rgba(192,57,43,0.3)' : 'none',
              transform: highlight ? 'scale(1.03)' : 'scale(1)',
              transition: 'transform 0.2s',
            }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{emoji}</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 600, color: highlight ? 'white' : 'var(--text)', marginBottom: 6 }}>{moment}</div>
              <div style={{ fontSize: 12, color: highlight ? 'rgba(255,255,255,0.7)' : 'var(--text-secondary)', marginBottom: 24, lineHeight: 1.5 }}>{detail}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[['Adulte', adulte], ['Enfant – 10 ans', enfant10], ['Enfant – 5 ans', enfant5]].map(([label, price]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 10, borderBottom: `1px solid ${highlight ? 'rgba(255,255,255,0.15)' : 'var(--border)'}` }}>
                    <span style={{ fontSize: 13, color: highlight ? 'rgba(255,255,255,0.8)' : 'var(--text-secondary)' }}>{label}</span>
                    <span style={{ fontFamily: 'var(--serif)', fontSize: 20, fontWeight: 600, color: highlight ? 'white' : 'var(--red)' }}>{price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Anniversaire */}
        <div style={{ background: 'linear-gradient(135deg, #1a1a1a, #2d1a1a)', borderRadius: 8, padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 36 }}>🎂</span>
          <div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 18, color: 'white', marginBottom: 4 }}>Repas offert pour votre anniversaire !</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
              Valable uniquement le jour de votre anniversaire · Présentation d'une pièce d'identité obligatoire · Minimum 3 personnes · Uniquement sur la formule buffet à volonté
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── MENU ── */
function MenuSection() {
  const cats = Object.keys(MENU);
  const [active, setActive] = useState(cats[0]);

  return (
    <section id="menu" style={{ padding: '96px 24px', background: 'white' }}>
      <div style={S.maxW}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 20 }}>
          <div>
            <p style={S.label}>À la carte</p>
            <h2 style={{ ...S.h2, marginBottom: 0 }}>La <em>carte</em></h2>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {cats.map(cat => (
              <button key={cat} onClick={() => setActive(cat)} style={{
                padding: '8px 18px', borderRadius: 20, fontSize: 13,
                border: '1px solid', cursor: 'pointer',
                borderColor: active === cat ? 'var(--red)' : 'var(--border)',
                background: active === cat ? 'var(--red)' : 'transparent',
                color: active === cat ? 'white' : 'var(--text-secondary)',
                transition: 'all 0.2s',
              }}>{cat}</button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 1, background: 'var(--border)', border: '1px solid var(--border)' }}>
          {MENU[active].map((item, i) => (
            <div key={i} style={{
              background: 'white', padding: '1.25rem 1.5rem',
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12,
              transition: 'background 0.15s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--off-white)'}
              onMouseLeave={e => e.currentTarget.style.background = 'white'}
            >
              <div>
                {item.code && <span style={{ fontSize: 10, color: 'var(--text-secondary)', letterSpacing: 1, textTransform: 'uppercase', marginRight: 6 }}>{item.code}</span>}
                <span style={{ fontSize: 14, color: 'var(--text)' }}>{item.name}</span>
              </div>
              <span style={{ fontFamily: 'var(--serif)', fontSize: 15, fontWeight: 600, color: 'var(--red)', whiteSpace: 'nowrap' }}>{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── HISTOIRE ── */
function Histoire() {
  return (
    <section id="histoire" style={{ padding: '96px 24px', background: 'var(--dark)' }}>
      <div style={{ ...S.maxW, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72, alignItems: 'center' }}>
        <div>
          <p style={{ ...S.label, color: 'var(--gold-light)' }}>Le restaurant</p>
          <h2 style={{ ...S.h2, color: 'white' }}>Un restaurant<br /><em>familial</em> au cœur<br />de Bois-Colombes</h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', lineHeight: 1.9, marginBottom: 20 }}>
            Depuis son ouverture, Asia King est bien plus qu'un restaurant — c'est un voyage culinaire à travers les saveurs d'Asie, à deux pas de Paris. Notre équipe familiale vous accueille dans une ambiance chaleureuse pour vous faire découvrir le meilleur de la cuisine asiatique.
          </p>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)', lineHeight: 1.9, marginBottom: 36 }}>
            Notre buffet à volonté vous propose une sélection généreuse de sushis fraîchement préparés, makis, woks, brochettes, nêms et bien plus encore. Des produits frais, sélectionnés avec soin, pour une expérience authentique à chaque visite.
          </p>
          <a href={CONFIG.googleMaps} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'var(--red)', color: 'white', borderRadius: 4,
            padding: '12px 24px', fontSize: 13, fontWeight: 500, textDecoration: 'none',
          }}>📍 Nous trouver sur Google Maps</a>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Horaires */}
          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '1.75rem' }}>
            <div style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--gold-light)', marginBottom: 16 }}>Horaires</div>
            {CONFIG.hours.map(({ day, midi, soir }) => (
              <div key={day} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingBottom: 12, marginBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <span style={{ fontSize: 14, color: 'white', fontWeight: 500 }}>{day}</span>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 13, color: midi === 'Fermé' ? 'var(--red-light)' : 'rgba(255,255,255,0.55)' }}>{midi}</div>
                  {soir && <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>{soir}</div>}
                </div>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '1.5rem' }}>
            <div style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--gold-light)', marginBottom: 14 }}>Contact</div>
            <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.9 }}>
              📍 {CONFIG.address}<br />
              📞 <a href={CONFIG.phoneLink} style={{ color: 'white', textDecoration: 'none' }}>{CONFIG.phone}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── CTA ── */
function CTA() {
  return (
    <section style={{ padding: '80px 24px', background: 'var(--red)' }}>
      <div style={{ ...S.maxW, textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px, 4vw, 44px)', color: 'white', fontWeight: 400, marginBottom: 12 }}>
          Prêt pour une expérience <em>asiatique</em> ?
        </h2>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', marginBottom: 36 }}>Réservez votre table dès maintenant</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={CONFIG.phoneLink} style={{
            background: 'white', color: 'var(--red)', borderRadius: 4,
            padding: '14px 32px', fontSize: 15, fontWeight: 600, textDecoration: 'none',
          }}>📞 {CONFIG.phone}</a>
          <a href={CONFIG.googleMaps} target="_blank" rel="noopener noreferrer" style={{
            background: 'transparent', color: 'white',
            border: '1px solid rgba(255,255,255,0.4)',
            borderRadius: 4, padding: '14px 32px', fontSize: 14, textDecoration: 'none',
          }}>📍 Itinéraire</a>
        </div>
      </div>
    </section>
  );
}

/* ── FOOTER ── */
function Footer() {
  return (
    <footer style={{ background: '#0D0D0D', padding: '40px 24px 24px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ ...S.maxW, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18 }}>👑</span>
          <span style={{ fontFamily: 'var(--serif)', fontSize: 16, color: 'var(--red)', fontWeight: 600 }}>Asia King</span>
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.2)' }}>© 2025 Asia King · 13 Rue d'Estienne d'Orves, Bois-Colombes</p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.15)' }}>Site réalisé par votre agence web</p>
      </div>
    </footer>
  );
}

/* ── APP ── */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <Nav scrolled={scrolled} />
      <Hero />
      <Tarifs />
      <MenuSection />
      <Histoire />
      <CTA />
      <Footer />
    </>
  );
}
