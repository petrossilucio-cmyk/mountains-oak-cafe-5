import React, { useState } from "react";
import heroImg from "./assets/hero.jpg";
import breakfastImg from "./assets/breakfast.jpg";
import dinnerImg from "./assets/dinner.jpg";
import omelettesImg from "./assets/omelettes.jpg";
import seafoodImg from "./assets/seafood.jpg";

const ADDRESS = "40282 CA-41 Unit 9, Oakhurst, CA 93644";
const PHONE_DISPLAY = "(559) 683-1120";
const PHONE_TEL = "+15596831120";
const MAPS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;
const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;

type MenuItem = { name: string; desc?: string; price: string };
type MenuCategory = { id: string; label: string; emoji: string; note?: string; img?: string; items: MenuItem[] };

const MENU: MenuCategory[] = [
  {
    id: "omelettes", label: "Omelettes", emoji: "🍳", img: omelettesImg,
    note: "3 fresh farm eggs, choice of hashbrowns, country potatoes, or fresh fruit. Includes toast, biscuit, English muffin, or pancakes.",
    items: [
      { name: "Ultimate Meat Lovers Omelette", desc: "Bacon, ham, sausage, linguica, cheddar & jack cheese", price: "$16.99" },
      { name: "California Omelette", desc: "Bacon, avocado, tomato, jack & cheddar cheese", price: "$16.99" },
      { name: "Spinach, Mushroom & Swiss Omelette", price: "$16.99" },
      { name: "Classic Denver Omelette", desc: "Ham, onions, bell peppers, cheddar", price: "$15.99" },
      { name: "Garden Omelette", desc: "Spinach, onions, peppers, mushrooms, tomatoes, jack & cheddar", price: "$16.75" },
      { name: "Chile Verde Omelette", desc: "Pork Chile Verde, cheese, onions", price: "$16.99" },
      { name: "Chorizo Omelette", desc: "Chorizo, jack & cheddar cheese", price: "$16.99" },
      { name: "Spanish Omelette", desc: "Spinach, onions, peppers, salsa, sour cream", price: "$16.75" },
    ],
  },
  {
    id: "border", label: "South of the Border", emoji: "🌮", img: breakfastImg,
    note: "Served with country potatoes, beans, and tortillas.",
    items: [
      { name: "Chile Relleno & Eggs", price: "$16.99" },
      { name: "Breakfast Chorizo Burrito", desc: "Scrambled eggs, chorizo, cheese, salsa, potatoes", price: "$15.99" },
      { name: "Huevos Rancheros", desc: "2 eggs, ranchero sauce, beans, potatoes, tortillas", price: "$15.99" },
      { name: "Mexican Breakfast Plate", desc: "Chorizo, scrambled eggs, beans, potatoes, tortillas", price: "$15.99" },
      { name: "Chilaquiles (Red or Green)", desc: "Corn tortilla chips, salsa, cheese, sour cream", price: "$15.99" },
      { name: "Chorizo Scramble", desc: "Eggs, chorizo, potatoes, cheese, beans, tortillas", price: "$16.59" },
      { name: "Meat Lovers Breakfast Burrito", desc: "Bacon, sausage, ham, linguica, eggs, cheese, potatoes", price: "$16.99" },
    ],
  },
  {
    id: "steaks", label: "Steaks & BBQ", emoji: "🥩", img: dinnerImg,
    items: [
      { name: "New York Steak (12 oz.)", desc: "Choice cut grilled to perfection", price: "$27.25" },
      { name: "St. Louis Style Pork Ribs (1/2 Rack)", desc: "House-made BBQ sauce", price: "$21.99" },
      { name: "St. Louis Style Pork Ribs (Full Rack)", price: "$26.99" },
      { name: "BBQ Tri-Tip Dinner", price: "$21.99" },
      { name: "Grilled Tri-Tip Dinner", price: "$21.99" },
      { name: "2 Grilled Bone-In Pork Chops", price: "$22.99" },
      { name: "Baked Meat Loaf Dinner", price: "$19.39" },
    ],
  },
  {
    id: "seafood", label: "Seafood & Mains", emoji: "🦞", img: seafoodImg,
    items: [
      { name: "Fish N Chips", desc: "Golden battered cod fillets", price: "$22.99" },
      { name: "Pan Seared Salmon with Dill Butter", price: "$23.99" },
      { name: "Seafood Platter", desc: "Fried cod, shrimp, scallops", price: "$23.99" },
      { name: "Fish Tacos with Mango Salsa", price: "$17.99" },
      { name: "Southern Fried Chicken", desc: "Crispy, with mashed potatoes", price: "$21.99" },
      { name: "BIG FOOT Country Fried Steak (10 oz.)", desc: "Mashed potatoes & gravy", price: "$22.99" },
    ],
  },
  {
    id: "sides", label: "Morning Sides", emoji: "🥓",
    items: [
      { name: "4 Bacon Strips", price: "$6.99" },
      { name: "2 Country Sausage Patties", price: "$5.99" },
      { name: "1/2 lb. Ham", price: "$6.99" },
      { name: "Fresh Hashbrowns", price: "$4.50" },
      { name: "Homemade Biscuit", price: "$3.99" },
      { name: "Fresh Bowl of Fruit", price: "$6.99" },
      { name: "Toast / English Muffin", price: "$2.99" },
      { name: "Tortilla", price: "$1.49" },
    ],
  },
  {
    id: "drinks", label: "Beverages", emoji: "🥤",
    items: [
      { name: "Coffee", price: "$3.25" },
      { name: "Orange Juice (12 oz.)", price: "$3.25" },
      { name: "Apple, Cranberry, or Mango Juice", price: "$3.25" },
      { name: "Milk", desc: "Small / Large", price: "$2.29 / $3.25" },
      { name: "Hot Chocolate", price: "$2.99" },
      { name: "Iced Tea", price: "$2.29" },
      { name: "Raspberry Iced Tea", price: "$2.29" },
      { name: "Lemonade", price: "$2.29" },
      { name: "Strawberry Lemonade", price: "$2.45" },
      { name: "Mango Fiesta Tea", price: "$2.45" },
    ],
  },
];

const features = [
  { emoji: "🍽️", title: "Huge Portions", desc: "Plates built for mountain appetites." },
  { emoji: "🍺", title: "Full Bar", desc: "Cold beer, cocktails & local wine." },
  { emoji: "🐾", title: "Dog-Friendly Patio", desc: "Bring the whole pack — water bowls on us." },
  { emoji: "✅", title: "Open 7 Days", desc: "Breakfast through dinner, every day." },
];

const reviews = [
  { quote: "The Tri-Tip Sandwich was absolutely incredible... tender, smoky, and packed with flavor.", name: "Sol P.", tag: "Visitor" },
  { quote: "The portions are so generous and served promptly. We truly appreciated this after our hike in Yosemite.", name: "Anna B.", tag: "Yosemite hiker" },
  { quote: "Amazing food, the people are so sweet! I recommend sitting outside, the view is great.", name: "Local guest", tag: "Oakhurst" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState(MENU[0].id);
  const activeCategory = MENU.find((m) => m.id === activeTab)!;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: "#2c2c2c", background: "#faf9f7" }}>
      {/* Banner */}
      <div style={{ background: "#3B5E3A", color: "#fff", textAlign: "center", padding: "10px 16px", fontSize: 14, position: "sticky", top: 0, zIndex: 100 }}>
        🌲 Located on Highway 41 — Your last great meal before Yosemite!
      </div>

      {/* Nav */}
      <header style={{ background: "rgba(250,249,247,0.95)", backdropFilter: "blur(8px)", borderBottom: "1px solid #e5e0d8", position: "sticky", top: 40, zIndex: 90, padding: "0 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 22 }}>🌲</span>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700 }}>
              Mountain <span style={{ color: "#3B5E3A" }}>Oaks</span> Cafe
            </span>
          </div>
          <nav style={{ display: "flex", gap: 28, fontSize: 14, fontWeight: 500 }}>
            {["#menu", "#about", "#reviews", "#visit"].map((href) => (
              <a key={href} href={href} style={{ color: "#555", textDecoration: "none" }}>
                {href.replace("#", "").charAt(0).toUpperCase() + href.replace("#", "").slice(1)}
              </a>
            ))}
          </nav>
          <a href={`tel:${PHONE_TEL}`} style={{ background: "#fff", border: "1.5px solid #3B5E3A", color: "#3B5E3A", borderRadius: 8, padding: "7px 16px", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>
            📞 {PHONE_DISPLAY}
          </a>
        </div>
      </header>

      {/* Hero */}
      <section style={{ position: "relative", overflow: "hidden", minHeight: 520, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img src={heroImg} alt="Mountain Oaks Cafe" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.52)" }} />
        <div style={{ position: "relative", textAlign: "center", color: "#fff", padding: "80px 24px", maxWidth: 800, margin: "0 auto" }}>
          <div style={{ fontSize: 12, letterSpacing: 3, color: "#f5c06a", marginBottom: 16, textTransform: "uppercase" }}>Oakhurst · California</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 6vw, 64px)", fontWeight: 700, lineHeight: 1.1, marginBottom: 20 }}>
            Homestyle Cooking at the Gateway to Yosemite
          </h1>
          <p style={{ fontSize: 18, opacity: 0.9, marginBottom: 32 }}>
            Breakfast, Lunch & Dinner — Open 7 Days a Week in Oakhurst, CA
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#menu" style={{ background: "#D4890A", color: "#fff", padding: "12px 28px", borderRadius: 8, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>See Our Menu</a>
            <a href={MAPS_URL} target="_blank" rel="noreferrer" style={{ background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,0.6)", padding: "12px 28px", borderRadius: 8, fontWeight: 600, textDecoration: "none", fontSize: 15 }}>📍 Get Directions</a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" style={{ padding: "80px 24px", maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontSize: 11, letterSpacing: 3, color: "#3B5E3A", fontWeight: 600, textTransform: "uppercase", marginBottom: 12 }}>Our Story</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700, marginBottom: 20 }}>A warm welcome in the mountains</h2>
        <p style={{ fontSize: 17, lineHeight: 1.8, color: "#666" }}>
          Mountain Oaks Cafe is a family-owned homestyle American restaurant tucked into the foothills of the Sierra Nevada.
          We serve generous portions of comfort food with friendly, attentive service, in a rustic mountain atmosphere.
          Settle into our cozy dining room or relax on the dog-friendly outdoor patio with a drink from our full bar —
          the perfect stop before or after a day in Yosemite.
        </p>
      </section>

      {/* Menu */}
      <section id="menu" style={{ background: "#f2ede6", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: 11, letterSpacing: 3, color: "#3B5E3A", fontWeight: 600, textTransform: "uppercase", marginBottom: 12 }}>From Our Kitchen</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700, marginBottom: 12 }}>Our Full Menu</h2>
            <p style={{ color: "#777", fontSize: 15 }}>Hearty plates, big flavors. Made from scratch every single day.</p>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 32 }}>
            {MENU.map((cat) => (
              <button key={cat.id} onClick={() => setActiveTab(cat.id)}
                style={{
                  padding: "8px 18px", borderRadius: 24, fontSize: 14, fontWeight: 500, cursor: "pointer", border: "1.5px solid",
                  background: activeTab === cat.id ? "#3B5E3A" : "#fff",
                  color: activeTab === cat.id ? "#fff" : "#555",
                  borderColor: activeTab === cat.id ? "#3B5E3A" : "#d5cfc7",
                  transition: "all 0.2s",
                }}>
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>

          {/* Active category */}
          <div style={{ background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 20px rgba(0,0,0,0.08)" }}>
            <div style={{ display: "grid", gridTemplateColumns: activeCategory.img ? "1fr 2fr" : "1fr" }}>
              {activeCategory.img && (
                <img src={activeCategory.img} alt={activeCategory.label}
                  style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: 300, maxHeight: 500 }} />
              )}
              <div style={{ padding: "36px 40px" }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: "#3B5E3A", marginBottom: 8 }}>
                  {activeCategory.emoji} {activeCategory.label}
                </h3>
                {activeCategory.note && <p style={{ fontSize: 13, color: "#888", fontStyle: "italic", marginBottom: 20 }}>{activeCategory.note}</p>}
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {activeCategory.items.map((item, i) => (
                    <li key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, padding: "12px 0", borderBottom: "1px solid #f0ebe4" }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 15 }}>{item.name}</div>
                        {item.desc && <div style={{ fontSize: 13, color: "#888", marginTop: 2 }}>{item.desc}</div>}
                      </div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "#3B5E3A", whiteSpace: "nowrap", fontSize: 16 }}>{item.price}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 11, letterSpacing: 3, color: "#3B5E3A", fontWeight: 600, textTransform: "uppercase", marginBottom: 12 }}>Why Visit Us</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700 }}>Built for hungry travelers & locals</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
            {features.map((f) => (
              <div key={f.title} style={{ background: "#fff", border: "1.5px solid #e8e2d9", borderRadius: 16, padding: "32px 24px", textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{f.emoji}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: "#777", lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" style={{ background: "#f2ede6", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 11, letterSpacing: 3, color: "#3B5E3A", fontWeight: 600, textTransform: "uppercase", marginBottom: 12 }}>Guest Reviews</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700 }}>Loved by locals & travelers</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {reviews.map((r) => (
              <div key={r.name} style={{ background: "#fff", borderRadius: 16, padding: "28px", border: "1.5px solid #e8e2d9", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
                <div style={{ color: "#D4890A", fontSize: 16, marginBottom: 12 }}>★★★★★</div>
                <p style={{ fontStyle: "italic", color: "#555", lineHeight: 1.7, marginBottom: 16 }}>"{r.quote}"</p>
                <div style={{ borderTop: "1px solid #f0ebe4", paddingTop: 12 }}>
                  <div style={{ fontWeight: 600 }}>{r.name}</div>
                  <div style={{ fontSize: 13, color: "#888" }}>{r.tag}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: 3, color: "#3B5E3A", fontWeight: 600, textTransform: "uppercase", marginBottom: 12 }}>Visit Us</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700, marginBottom: 16 }}>Find your seat by the fire</h2>
            <p style={{ color: "#777", marginBottom: 32, lineHeight: 1.7 }}>We're right on Highway 41, just minutes from the south entrance to Yosemite. Walk-ins welcome.</p>
            {[
              { icon: "📍", label: "Address", value: ADDRESS },
              { icon: "📞", label: "Phone", value: PHONE_DISPLAY },
              { icon: "✉️", label: "Email", value: "info@mountainoakscafe.com" },
              { icon: "🕐", label: "Hours", value: "Mon–Thu & Sun: 7am–8:30pm\nFri–Sat: 7am–9pm" },
            ].map((item) => (
              <div key={item.label} style={{ display: "flex", gap: 16, marginBottom: 20 }}>
                <span style={{ fontSize: 20 }}>{item.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: 2 }}>{item.label}</div>
                  <div style={{ color: "#777", fontSize: 14, whiteSpace: "pre-line" }}>{item.value}</div>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" style={{ background: "#3B5E3A", color: "#fff", padding: "12px 24px", borderRadius: 8, fontWeight: 600, textDecoration: "none", fontSize: 14 }}>Get Directions</a>
              <a href={`tel:${PHONE_TEL}`} style={{ background: "#fff", color: "#3B5E3A", border: "2px solid #3B5E3A", padding: "12px 24px", borderRadius: 8, fontWeight: 600, textDecoration: "none", fontSize: 14 }}>Call Us</a>
            </div>
          </div>
          <div style={{ borderRadius: 16, overflow: "hidden", border: "1.5px solid #e8e2d9", minHeight: 400, boxShadow: "0 2px 20px rgba(0,0,0,0.08)" }}>
            <iframe title="Map" src={MAPS_EMBED} style={{ width: "100%", height: "100%", minHeight: 400, border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#2a1a10", color: "#fff", padding: "48px 24px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginBottom: 32 }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, marginBottom: 12 }}>🌲 Mountain Oaks Cafe</div>
            <p style={{ fontSize: 14, opacity: 0.7, lineHeight: 1.7, maxWidth: 300 }}>Homestyle American comfort food at the gateway to Yosemite National Park.</p>
          </div>
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, marginBottom: 14 }}>Contact</h3>
            <ul style={{ listStyle: "none", padding: 0, fontSize: 14, opacity: 0.85, lineHeight: 2 }}>
              <li>📞 <a href={`tel:${PHONE_TEL}`} style={{ color: "#fff", textDecoration: "none" }}>{PHONE_DISPLAY}</a></li>
              <li>✉️ <a href="mailto:info@mountainoakscafe.com" style={{ color: "#fff", textDecoration: "none" }}>info@mountainoakscafe.com</a></li>
              <li>📍 {ADDRESS}</li>
            </ul>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 20, textAlign: "center", fontSize: 12, opacity: 0.5 }}>
          © 2026 Mountain Oaks Cafe · Oakhurst, California
        </div>
      </footer>
    </div>
  );
}
