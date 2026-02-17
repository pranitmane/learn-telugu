"use client"
import { useState, useMemo, useEffect } from "react";
import Image from "next/image";

// ─── VOWELS (అచ్చులు) ────────────────────────────────────────────────────────
const VOWELS = [
  { letter: "అ", sound: "a",   word: "అమ్మ (amma) — mother",       english: "Mother",        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/India_women_domestic_work.jpg/400px-India_women_domestic_work.jpg",                                                 bg: "#FFF3E0", accent: "#FF7043" },
  { letter: "ఆ", sound: "aa",  word: "ఆవు (aavu) — cow",            english: "Cow",            image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Cow_female_black_white.jpg/400px-Cow_female_black_white.jpg",                                                        bg: "#E8F5E9", accent: "#43A047" },
  { letter: "ఇ", sound: "i",   word: "ఇల్లు (illu) — house",        english: "House",          image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/House_of_the_Mayor_-_geograph.org.uk_-_1613254.jpg/400px-House_of_the_Mayor_-_geograph.org.uk_-_1613254.jpg",        bg: "#E3F2FD", accent: "#1E88E5" },
  { letter: "ఈ", sound: "ee",  word: "ఈగ (eega) — fly",             english: "Fly (insect)",   image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Greenbottle_fly_05.jpg/400px-Greenbottle_fly_05.jpg",                                                               bg: "#F3E5F5", accent: "#8E24AA" },
  { letter: "ఉ", sound: "u",   word: "ఉడత (udatha) — squirrel",     english: "Squirrel",       image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Squirrel_posing.jpg/400px-Squirrel_posing.jpg",                                                                     bg: "#FFF8E1", accent: "#F9A825" },
  { letter: "ఊ", sound: "oo",  word: "ఊయల (ooyala) — swing",        english: "Swing",          image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Swing_set_2.jpg/400px-Swing_set_2.jpg",                                                                             bg: "#E0F7FA", accent: "#00ACC1" },
  { letter: "ఋ", sound: "ru",  word: "ఋషి (rushi) — sage",          english: "Meditating sage",image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Meditating_in_Lotus_position.jpg/400px-Meditating_in_Lotus_position.jpg",                                           bg: "#EDE7F6", accent: "#5E35B1" },
  { letter: "ఎ", sound: "e",   word: "ఏనుగు (enugu) — elephant",    english: "Elephant",       image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/African_Bush_Elephant.jpg/400px-African_Bush_Elephant.jpg",                                                          bg: "#ECEFF1", accent: "#546E7A" },
  { letter: "ఏ", sound: "ae",  word: "ఏడ్పు (aedpu) — tears",       english: "Water drop",     image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Drop_of_water.jpg/400px-Drop_of_water.jpg",                                                                         bg: "#FCE4EC", accent: "#E91E63" },
  { letter: "ఐ", sound: "ai",  word: "ఐదు (aidu) — five",           english: "Five (hand)",    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Hand_made_with_clay_2_%28cropped%29.jpg/400px-Hand_made_with_clay_2_%28cropped%29.jpg",                              bg: "#E8EAF6", accent: "#3949AB" },
  { letter: "ఒ", sound: "o",   word: "ఒంట్రె (ontre) — camel",      english: "Camel",          image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Camels_in_Jordan.jpg/400px-Camels_in_Jordan.jpg",                                                                   bg: "#FBE9E7", accent: "#E64A19" },
  { letter: "ఓ", sound: "oh",  word: "ఓడ (oda) — ship",             english: "Ship",           image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/VLCC_DEVON_off_Singapore.jpg/400px-VLCC_DEVON_off_Singapore.jpg",                                                   bg: "#E1F5FE", accent: "#039BE5" },
  { letter: "ఔ", sound: "au",  word: "ఔషధం (aushadam) — medicine",  english: "Medicine",       image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Medicaments_p%C3%A9rim%C3%A9s.jpg/400px-Medicaments_p%C3%A9rim%C3%A9s.jpg",                                         bg: "#E8F5E9", accent: "#2E7D32" },
];

// ─── CONSONANTS (హల్లులు) ─────────────────────────────────────────────────────
// 5 varga groups (క చ ట త ప) + misc (య ర ల వ శ ష స హ ళ క్ష ఱ)
// Accent cycles through warm palette per varga to distinguish groups visually
const CONSONANTS = [
  // క-వర్గం (ka-varga) — velars
  { letter: "క", sound: "ka",  word: "కాకి (kaaki) — crow",          english: "Crow",           image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Corvus_corone_Corbeau_freux_2.jpg/400px-Corvus_corone_Corbeau_freux_2.jpg",                                          bg: "#FFF3E0", accent: "#FF8F00" },
  { letter: "ఖ", sound: "kha", word: "ఖర్చు (kharchu) — expense",    english: "Coins / Money",  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Euro_coins_and_banknotes.jpg/400px-Euro_coins_and_banknotes.jpg",                                                   bg: "#FFF3E0", accent: "#FF8F00" },
  { letter: "గ", sound: "ga",  word: "గుర్రం (gurramu) — horse",     english: "Horse",          image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Collage_of_Nine_Horses.jpg/400px-Collage_of_Nine_Horses.jpg",                                                      bg: "#FFF3E0", accent: "#FF8F00" },
  { letter: "ఘ", sound: "gha", word: "ఘంట (ghanta) — bell",         english: "Bell",           image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/GoldenTemple-Amritsar.jpg/400px-GoldenTemple-Amritsar.jpg",                                                        bg: "#FFF3E0", accent: "#FF8F00" },
  { letter: "ఙ", sound: "nga", word: "ఙా (nga) — rare letter",       english: "Ancient script", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Palmleafmanuscript.jpg/400px-Palmleafmanuscript.jpg",                                                              bg: "#FFF3E0", accent: "#FF8F00" },

  // చ-వర్గం (cha-varga) — palatals
  { letter: "చ", sound: "cha", word: "చేప (chepa) — fish",           english: "Fish",           image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Camponotus_flavomarginatus_ant.jpg/400px-Camponotus_flavomarginatus_ant.jpg",                                       bg: "#E3F2FD", accent: "#0288D1" },
  { letter: "చ", sound: "cha", word: "చేప (chepa) — fish",           english: "Fish",           image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/CodPair.jpg/400px-CodPair.jpg",                                                                                    bg: "#E3F2FD", accent: "#0288D1" },
  { letter: "ఛ", sound: "chha",word: "ఛత్రం (chhatram) — umbrella", english: "Umbrella",       image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Umbrella_2009-02-10.jpg/400px-Umbrella_2009-02-10.jpg",                                                            bg: "#E3F2FD", accent: "#0288D1" },
  { letter: "జ", sound: "ja",  word: "జెండా (jenda) — flag",         english: "Flag",           image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Flag_of_India.svg/400px-Flag_of_India.svg.png",                                                                    bg: "#E3F2FD", accent: "#0288D1" },
  { letter: "ఝ", sound: "jha", word: "ఝరి (jhari) — waterfall",      english: "Waterfall",      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Above_Niagara.jpg/400px-Above_Niagara.jpg",                                                                        bg: "#E3F2FD", accent: "#0288D1" },
  { letter: "ఞ", sound: "nya", word: "ఞానం (gnanam) — wisdom",       english: "Wisdom / Book",  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/The_Birth_of_the_Reader_%28La_naissance_du_lecteur%29.jpg/400px-The_Birth_of_the_Reader_%28La_naissance_du_lecteur%29.jpg", bg: "#E3F2FD", accent: "#0288D1" },

  // ట-వర్గం (ta-varga) — retroflexes
  { letter: "ట", sound: "ta",  word: "టమాట (tamata) — tomato",       english: "Tomato",         image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Bright_red_tomato_and_cross_section02.jpg/400px-Bright_red_tomato_and_cross_section02.jpg",                         bg: "#FCE4EC", accent: "#C62828" },
  { letter: "ఠ", sound: "tha", word: "ఠీవి (theevi) — dignity",      english: "Peacock",        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Single_Peacock_05.jpg/400px-Single_Peacock_05.jpg",                                                                bg: "#FCE4EC", accent: "#C62828" },
  { letter: "డ", sound: "da",  word: "డబ్బు (dabbu) — money",        english: "Money / Coins",  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Euro_coins_and_banknotes.jpg/400px-Euro_coins_and_banknotes.jpg",                                                   bg: "#FCE4EC", accent: "#C62828" },
  { letter: "ఢ", sound: "dha", word: "ఢంకా (dhanka) — drum",         english: "Drum",           image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Dhol_drum.jpg/400px-Dhol_drum.jpg",                                                                                bg: "#FCE4EC", accent: "#C62828" },
  { letter: "ణ", sound: "na",  word: "ణమస్కారం (namaskaram) — greeting", english: "Greeting",  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Vandana_mudra.jpg/400px-Vandana_mudra.jpg",                                                                        bg: "#FCE4EC", accent: "#C62828" },

  // త-వర్గం (tha-varga) — dentals
  { letter: "త", sound: "tha", word: "తల (thala) — head",            english: "Head / Mind",    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Gray_brain.png/400px-Gray_brain.png",                                                                              bg: "#E8F5E9", accent: "#2E7D32" },
  { letter: "థ", sound: "tha", word: "థాలి (thaali) — plate",        english: "Plate of food",  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Thali_detail_in_a_South_Indian_restaurant.jpg/400px-Thali_detail_in_a_South_Indian_restaurant.jpg",               bg: "#E8F5E9", accent: "#2E7D32" },
  { letter: "ద", sound: "da",  word: "దారి (daari) — path/road",     english: "Road / Path",    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Autobahn_drivers_eye_view.jpg/400px-Autobahn_drivers_eye_view.jpg",                                                bg: "#E8F5E9", accent: "#2E7D32" },
  { letter: "ధ", sound: "dha", word: "ధాన్యం (dhaanyam) — grain",    english: "Grain / Wheat",  image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Wheat_close-up.JPG/400px-Wheat_close-up.JPG",                                                                     bg: "#E8F5E9", accent: "#2E7D32" },
  { letter: "న", sound: "na",  word: "నది (nadi) — river",           english: "River",          image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Rio_Javari.jpg/400px-Rio_Javari.jpg",                                                                              bg: "#E8F5E9", accent: "#2E7D32" },

  // ప-వర్గం (pa-varga) — labials
  { letter: "ప", sound: "pa",  word: "పాము (paamu) — snake",         english: "Snake",          image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Eunectes_murinus3.jpg/400px-Eunectes_murinus3.jpg",                                                                bg: "#EDE7F6", accent: "#6A1B9A" },
  { letter: "ఫ", sound: "pha", word: "ఫలం (phalam) — fruit",         english: "Fruit",          image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Good_Food_Display_-_NCI_Visuals_Online.jpg/400px-Good_Food_Display_-_NCI_Visuals_Online.jpg",                      bg: "#EDE7F6", accent: "#6A1B9A" },
  { letter: "బ", sound: "ba",  word: "బండి (bandi) — cart/vehicle",  english: "Bullock cart",   image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Bullock_cart_Kerala.jpg/400px-Bullock_cart_Kerala.jpg",                                                            bg: "#EDE7F6", accent: "#6A1B9A" },
  { letter: "భ", sound: "bha", word: "భూమి (bhoomi) — earth",        english: "Earth",          image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/400px-The_Earth_seen_from_Apollo_17.jpg",                                         bg: "#EDE7F6", accent: "#6A1B9A" },
  { letter: "మ", sound: "ma",  word: "మనుషులు (manushulu) — people", english: "People",         image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Crowd_at_Javits.jpg/400px-Crowd_at_Javits.jpg",                                                                   bg: "#EDE7F6", accent: "#6A1B9A" },

  // అవర్గీయ హల్లులు — semi-vowels & sibilants
  { letter: "య", sound: "ya",  word: "యానం (yaanam) — journey",      english: "Journey / Train",image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Train_at_Shillong_station.jpg/400px-Train_at_Shillong_station.jpg",                                                bg: "#E0F7FA", accent: "#006064" },
  { letter: "ర", sound: "ra",  word: "రాజు (raaju) — king",          english: "King / Crown",   image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Imperial_State_Crown_front.jpg/400px-Imperial_State_Crown_front.jpg",                                              bg: "#E0F7FA", accent: "#006064" },
  { letter: "ల", sound: "la",  word: "లేడి (ledi) — deer",           english: "Deer",           image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Spotted_deer_in_Kinnarsani.jpg/400px-Spotted_deer_in_Kinnarsani.jpg",                                              bg: "#E0F7FA", accent: "#006064" },
  { letter: "వ", sound: "va",  word: "వంట (vanta) — cooking",        english: "Cooking / Fire", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Cooking_on_the_Beach.jpg/400px-Cooking_on_the_Beach.jpg",                                                         bg: "#E0F7FA", accent: "#006064" },
  { letter: "శ", sound: "sha", word: "శంఖం (shankham) — conch",      english: "Conch shell",    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Shankha.jpg/400px-Shankha.jpg",                                                                                    bg: "#FFF8E1", accent: "#E65100" },
  { letter: "ష", sound: "sha", word: "షడ్జమం (shadjamam) — musical note", english: "Music note",image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Music_notes_background.jpg/400px-Music_notes_background.jpg",                                                    bg: "#FFF8E1", accent: "#E65100" },
  { letter: "స", sound: "sa",  word: "సింహం (simham) — lion",        english: "Lion",           image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Lion_waiting_in_Namibia.jpg/400px-Lion_waiting_in_Namibia.jpg",                                                    bg: "#FFF8E1", accent: "#E65100" },
  { letter: "హ", sound: "ha",  word: "హంస (hamsa) — swan",           english: "Swan",           image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Whooper_swan_1.jpg/400px-Whooper_swan_1.jpg",                                                                     bg: "#FFF8E1", accent: "#E65100" },
  { letter: "ళ", sound: "la",  word: "ళళళ — retroflex la",          english: "Palm leaf",      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Palmleafmanuscript.jpg/400px-Palmleafmanuscript.jpg",                                                              bg: "#FFF8E1", accent: "#E65100" },
  { letter: "క్ష", sound: "ksha", word: "క్షణం (kshanam) — moment",  english: "Hourglass / Time",image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Wooden_hourglass_3.jpg/400px-Wooden_hourglass_3.jpg",                                                           bg: "#FFF8E1", accent: "#E65100" },
  { letter: "ఱ", sound: "rra", word: "ఱాయి (raayi) — stone",        english: "Stone / Rock",   image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Granite_Pink.jpg/400px-Granite_Pink.jpg",                                                                         bg: "#FFF8E1", accent: "#E65100" },
];

// Fix: remove the duplicated చ entry
const CONSONANTS_CLEAN = (() => {
  const seen = new Set();
  return CONSONANTS.filter(c => {
    if (seen.has(c.letter)) return false;
    seen.add(c.letter);
    return true;
  });
})();

function shuffleArray(arr: typeof VOWELS) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const MODE_LABELS = [
  { key: "vowels",     label: "అచ్చులు", sub: "Vowels",      count: VOWELS.length },
  { key: "consonants", label: "హల్లులు", sub: "Consonants",  count: CONSONANTS_CLEAN.length },
  { key: "both",       label: "అన్నీ",   sub: "All",          count: VOWELS.length + CONSONANTS_CLEAN.length },
];

export default function TeluguFlashcardsApp() {
  const [mode, setMode]       = useState("vowels");
  const [shuffled, setShuffled] = useState(false);
  const [index, setIndex]     = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [animating, setAnimating] = useState(false);

  const baseCards = useMemo(() => {
    if (mode === "vowels") return VOWELS;
    if (mode === "consonants") return CONSONANTS_CLEAN;
    return [...VOWELS, ...CONSONANTS_CLEAN];
  }, [mode]);

  const cards = useMemo(() => (shuffled ? shuffleArray(baseCards) : baseCards), [shuffled, baseCards]);
  const c = cards[index] || cards[0];

  function navigate(dir: number) {
    if (animating) return;
    setAnimating(true);
    setFlipped(false);
    setImgError(false);
    setTimeout(() => {
      setIndex((p) => (p + dir + cards.length) % cards.length);
      setAnimating(false);
    }, 260);
  }

  function switchMode(m: string) {
    setMode(m);
    setIndex(0);
    setFlipped(false);
    setImgError(false);
  }

  const fallback = `https://placehold.co/400x400/${c.accent.replace("#", "")}/ffffff?text=${encodeURIComponent(c.english)}`;
  const modeLabel = MODE_LABELS.find(m => m.key === mode);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(140deg, #0d1117 0%, #161b22 55%, #0d1b2a 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      fontFamily: "'Palatino Linotype', 'Book Antiqua', Georgia, serif",
      padding: "20px 16px", position: "relative", overflowX: "hidden",
    }}>

      {/* Ambient glow blobs */}
      <div style={{ position: "fixed", top: "-8%", right: "-4%", width: 360, height: 360, borderRadius: "50%", background: `radial-gradient(circle, ${c.accent}22 0%, transparent 70%)`, transition: "background 0.8s", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: "-6%", left: "-4%", width: 280, height: 280, borderRadius: "50%", background: `radial-gradient(circle, ${c.accent}18 0%, transparent 70%)`, transition: "background 0.8s", pointerEvents: "none" }} />

      {/* ── HEADER ── */}
      <header style={{ textAlign: "center", marginBottom: 20 }}>
        <h1 style={{ color: "#fff", fontSize: 22, fontWeight: 700, letterSpacing: "0.12em", margin: 0, textShadow: `0 0 28px ${c.accent}88`, transition: "text-shadow 0.5s" }}>
          తెలుగు అక్షరమాల
        </h1>
        <p style={{ color: "#4b5563", fontSize: 10, marginTop: 4, letterSpacing: "0.28em", textTransform: "uppercase" }}>
          Telugu Script · Flashcards
        </p>
      </header>

      {/* ── MODE TOGGLE ── */}
      <div style={{
        display: "flex", gap: 0, marginBottom: 22,
        background: "#0f1520", borderRadius: 16,
        border: "1px solid #ffffff14", overflow: "hidden",
        boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
      }}>
        {MODE_LABELS.map((m, i) => {
          const active = mode === m.key;
          return (
            <button
              key={m.key}
              onClick={() => switchMode(m.key)}
              style={{
                padding: "10px 20px",
                background: active ? c.accent : "transparent",
                border: "none",
                borderLeft: i > 0 ? "1px solid #ffffff12" : "none",
                color: active ? "#fff" : "#6b7280",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: 13,
                fontWeight: active ? 700 : 400,
                transition: "background 0.35s, color 0.3s",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
                boxShadow: active ? `0 0 24px ${c.accent}44` : "none",
              }}
            >
              <span style={{ fontSize: 15 }}>{m.label}</span>
              <span style={{ fontSize: 9, letterSpacing: "0.15em", opacity: 0.75 }}>
                {m.sub} · {m.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── PROGRESS BAR ── */}
      <div style={{ width: "100%", maxWidth: 460, marginBottom: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
          <span style={{ color: "#6b7280", fontSize: 10, letterSpacing: 1 }}>
            CARD {index + 1} / {cards.length}
            <span style={{ marginLeft: 8, color: "#374151", fontSize: 9 }}>
              [{modeLabel?.sub}]
            </span>
          </span>
          <span style={{ color: c.accent, fontSize: 10, transition: "color 0.4s" }}>
            {Math.round(((index + 1) / cards.length) * 100)}% COMPLETE
          </span>
        </div>
        <div style={{ height: 3, background: "#ffffff0d", borderRadius: 999 }}>
          <div style={{
            height: "100%",
            width: `${((index + 1) / cards.length) * 100}%`,
            background: `linear-gradient(90deg, ${c.accent}88, ${c.accent})`,
            borderRadius: 999,
            transition: "width 0.5s ease, background 0.6s ease",
          }} />
        </div>
      </div>

      {/* ── FLASHCARD ── */}
      <div
        onClick={() => setFlipped((f) => !f)}
        style={{
          width: "100%", maxWidth: 460, minHeight: 340,
          borderRadius: 24,
          background: flipped
            ? `linear-gradient(145deg, ${c.bg}, #ffffff)`
            : "linear-gradient(145deg, #1c2333, #161b27)",
          border: `1.5px solid ${c.accent}30`,
          boxShadow: `0 0 0 1px ${c.accent}10, 0 20px 60px rgba(0,0,0,0.55), 0 0 80px ${c.accent}14`,
          padding: "40px 32px 36px",
          cursor: "pointer",
          transition: "background 0.5s ease, box-shadow 0.5s ease, opacity 0.26s ease, transform 0.26s ease",
          opacity: animating ? 0 : 1,
          transform: animating ? "translateY(8px) scale(0.98)" : "translateY(0) scale(1)",
          userSelect: "none",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          textAlign: "center",
        }}
      >
        {!flipped ? (
          /* FRONT */
          <>
            <div style={{
              fontSize: 110, lineHeight: 1.05, fontWeight: 900,
              color: c.accent,
              textShadow: `0 0 60px ${c.accent}50, 0 0 120px ${c.accent}20`,
              transition: "color 0.5s, text-shadow 0.5s",
              marginBottom: 12,
            }}>
              {c.letter}
            </div>
            <div style={{
              display: "inline-block", padding: "4px 18px",
              borderRadius: 999, border: `1px solid ${c.accent}50`,
              color: c.accent, fontSize: 13, letterSpacing: "0.2em",
              marginBottom: 26, transition: "color 0.5s, border-color 0.5s",
            }}>
              /{c.sound}/
            </div>
            <div style={{ color: "#4b5563", fontSize: 11, letterSpacing: "0.15em" }}>
              tap to reveal example →
            </div>
          </>
        ) : (
          /* BACK */
          <>
            <div style={{ fontSize: 44, fontWeight: 900, color: c.accent, lineHeight: 1, marginBottom: 2 }}>
              {c.letter}
            </div>
            <div style={{ color: "#374151", fontSize: 12, letterSpacing: "0.18em", marginBottom: 8 }}>
              /{c.sound}/
            </div>
            <div style={{ color: "#1f2937", fontSize: 14, fontStyle: "italic", marginBottom: 18 }}>
              {c.word}
            </div>
            <div style={{
              width: 190, height: 190, borderRadius: 14, overflow: "hidden",
              boxShadow: `0 8px 36px ${c.accent}44`,
              border: `3px solid ${c.accent}`, margin: "0 auto",
            }}>
              <Image
                src={imgError ? fallback : c.image}
                alt={c.english}
                onError={() => setImgError(true)}
                width={190}
                height={190}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <div style={{ color: "#6b7280", fontSize: 11, marginTop: 11, letterSpacing: "0.12em" }}>
              {c.english}
            </div>
          </>
        )}
      </div>

      {/* ── CONTROLS ── */}
      <div style={{ display: "flex", gap: 10, marginTop: 20, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
        <button
          onClick={() => navigate(-1)}
          onMouseOver={e => e.currentTarget.style.background = "#ffffff1a"}
          onMouseOut={e => e.currentTarget.style.background = "#ffffff0d"}
          style={ctrlBtn({ bg: "#ffffff0d", border: "1px solid #ffffff18" })}
        >
          ← Prev
        </button>

        <button
          onClick={() => { setShuffled(s => !s); setIndex(0); setFlipped(false); }}
          style={ctrlBtn({
            bg: shuffled ? c.accent : "#ffffff08",
            border: `1px solid ${c.accent}55`,
            shadow: shuffled ? `0 4px 20px ${c.accent}44` : "none",
            bold: shuffled,
          })}
        >
          🔀 {shuffled ? "Shuffled" : "Shuffle"}
        </button>

        <button
          onClick={() => navigate(1)}
          onMouseOver={e => e.currentTarget.style.opacity = "0.87"}
          onMouseOut={e => e.currentTarget.style.opacity = "1"}
          style={ctrlBtn({ bg: c.accent, shadow: `0 4px 24px ${c.accent}55`, bold: true })}
        >
          Next →
        </button>
      </div>

      {/* ── DOT NAVIGATION ── */}
      <div style={{ display: "flex", gap: 4, marginTop: 18, flexWrap: "wrap", justifyContent: "center", maxWidth: 460 }}>
        {cards.map((card, i) => (
          <button
            key={i}
            onClick={() => { setIndex(i); setFlipped(false); setImgError(false); }}
            title={card.letter}
            style={{
              width: i === index ? 22 : 6, height: 6,
              borderRadius: 999, border: "none",
              background: i === index ? c.accent : "#ffffff1e",
              cursor: "pointer", padding: 0,
              transition: "width 0.35s ease, background 0.35s ease",
            }}
          />
        ))}
      </div>

      <p style={{ color: "#4b5563", fontSize: 10, marginTop: 16, letterSpacing: "0.12em" }}>
        Click card to flip · Dots to jump to any letter
      </p>
    </div>
  );
}

function ctrlBtn({ bg = "", border = "", shadow = "", bold = false }: { bg?: string; border?: string; shadow?: string; bold?: boolean } = {}) {
  return {
    padding: "11px 22px", borderRadius: 12,
    border: border || "none",
    background: bg || "#ffffff10",
    color: "#fff", fontSize: 14,
    cursor: "pointer", fontWeight: bold ? 700 : 400,
    boxShadow: shadow || "none",
    fontFamily: "'Palatino Linotype', Georgia, serif",
    transition: "opacity 0.2s, background 0.3s",
  };
}