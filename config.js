/**
 * ════════════════════════════════════════════════════════
 *  FESTIVAL CONFIG — Edit ONLY this file to change festivals
 * ════════════════════════════════════════════════════════
 *
 *  Copy this file, change the values below, and you have
 *  a brand-new festival greeting site. Nothing else to touch.
 *
 *  Festival presets (uncomment the one you want):
 * ────────────────────────────────────────────────────────
 */

const FESTIVAL_CONFIG = {

  // ── Core Text ─────────────────────────────────────────
  FESTIVAL_NAME:    "Diwali",          // e.g. "Holi", "Eid", "Christmas"
  FESTIVAL_EMOJI:   "🪔",              // e.g. "🎨", "🌙", "🎄", "🎆", "🏹"
  FESTIVAL_GREETING: "Happy Diwali",  // Full greeting phrase
  FESTIVAL_TAGLINE:  "Festival of Lights", // Shown under emoji on sender screen

  // Message shown to receiver.
  // {SENDER} is replaced with the sender's actual name at runtime.
  FESTIVAL_MESSAGE: "{SENDER} wishes you and your family a very Happy Diwali! 🪔",

  // WhatsApp share text. {SENDER}, {LINK}, {FESTIVAL_NAME} are replaced at runtime.
  WHATSAPP_TEXT: "🪔 *{SENDER}* is wishing you a very Happy Diwali!\n\nOpen this special greeting: {LINK}\n\nCreate your own wishes too! ✨",

  // Page title for SEO and browser tab
  PAGE_TITLE: "Happy Diwali Wishes | Send Diwali Greetings to Family & Friends",
  PAGE_DESCRIPTION: "Send beautiful personalised Diwali wishes to your loved ones. Create your own link and share instantly on WhatsApp.",

  // ── Theme Colors ──────────────────────────────────────
  // Change these 4 values to re-skin the entire website
  COLORS: {
    primary:   "#FF6B00",   // Main brand color — buttons, accents
    secondary: "#FFD700",   // Gold accent — highlights, glows
    bg_from:   "#1a0500",   // Gradient top — dark part
    bg_to:     "#3d1200",   // Gradient bottom — slightly lighter
    text_on_primary: "#fff" // Text color on primary buttons
  },

  // ── Floating Particles ────────────────────────────────
  // Shown as animated background elements on the receiver screen
  PARTICLES: ["🪔", "✨", "🎆", "🌟", "💫"],

  // ── Confetti Colors ───────────────────────────────────
  CONFETTI: ["#FF6B00", "#FFD700", "#FF4500", "#FFF", "#FF8C00", "#FFEC00"]

};

/* ═══════════════════════════════════════════════════════
   FESTIVAL PRESET REFERENCE — Copy-paste to switch

   HOLI:
   FESTIVAL_NAME:"Holi" FESTIVAL_EMOJI:"🎨" FESTIVAL_GREETING:"Happy Holi"
   FESTIVAL_MESSAGE:"{SENDER} wishes you a very colourful and joyful Holi! 🎨"
   COLORS: primary:"#E91E63" secondary:"#FF9800" bg_from:"#1a0030" bg_to:"#3d0060"
   PARTICLES:["🎨","🌈","💦","🌸","✨"]

   EID:
   FESTIVAL_NAME:"Eid" FESTIVAL_EMOJI:"🌙" FESTIVAL_GREETING:"Eid Mubarak"
   FESTIVAL_MESSAGE:"{SENDER} wishes you and your family Eid Mubarak! 🌙"
   COLORS: primary:"#2E7D32" secondary:"#FFD700" bg_from:"#001a00" bg_to:"#003300"
   PARTICLES:["🌙","⭐","🌟","🎊","✨"]

   CHRISTMAS:
   FESTIVAL_NAME:"Christmas" FESTIVAL_EMOJI:"🎄" FESTIVAL_GREETING:"Merry Christmas"
   FESTIVAL_MESSAGE:"{SENDER} wishes you a very Merry Christmas! 🎄"
   COLORS: primary:"#C62828" secondary:"#FFD700" bg_from:"#0a1f0a" bg_to:"#003300"
   PARTICLES:["❄️","🎄","⭐","🎁","🔔"]

   NEW YEAR:
   FESTIVAL_NAME:"New Year" FESTIVAL_EMOJI:"🎆" FESTIVAL_GREETING:"Happy New Year"
   FESTIVAL_MESSAGE:"{SENDER} wishes you a Happy and Prosperous New Year! 🎆"
   COLORS: primary:"#7C4DFF" secondary:"#FFD700" bg_from:"#0a0025" bg_to:"#1a0050"
   PARTICLES:["🎆","✨","🥂","🎊","⭐"]

   INDEPENDENCE DAY:
   FESTIVAL_NAME:"Independence Day" FESTIVAL_EMOJI:"🇮🇳" FESTIVAL_GREETING:"Happy Independence Day"
   FESTIVAL_MESSAGE:"{SENDER} wishes you a Happy 79th Independence Day! 🇮🇳 Jai Hind!"
   COLORS: primary:"#FF6B00" secondary:"#138808" bg_from:"#000d1a" bg_to:"#001a33"
   PARTICLES:["🇮🇳","✨","🎊","🕊️","⭐"]

   RAKSHA BANDHAN:
   FESTIVAL_NAME:"Raksha Bandhan" FESTIVAL_EMOJI:"🏹" FESTIVAL_GREETING:"Happy Raksha Bandhan"
   FESTIVAL_MESSAGE:"{SENDER} wishes you a very Happy Raksha Bandhan! 💛"
   COLORS: primary:"#E91E63" secondary:"#FFD700" bg_from:"#1a0030" bg_to:"#2d0050"
   PARTICLES:["🏹","💛","✨","🌺","💖"]

   JANMASHTAMI:
   FESTIVAL_NAME:"Janmashtami" FESTIVAL_EMOJI:"🦚" FESTIVAL_GREETING:"Happy Janmashtami"
   FESTIVAL_MESSAGE:"{SENDER} wishes you a very Happy Janmashtami! 🦚 Jai Shri Krishna!"
   COLORS: primary:"#1565C0" secondary:"#FFD700" bg_from:"#000a1a" bg_to:"#001a3d"
   PARTICLES:["🦚","🪈","✨","🌸","⭐"]
═══════════════════════════════════════════════════════ */

// Freeze config so it can't be mutated at runtime
Object.freeze(FESTIVAL_CONFIG);
Object.freeze(FESTIVAL_CONFIG.COLORS);
Object.freeze(FESTIVAL_CONFIG.PARTICLES);
Object.freeze(FESTIVAL_CONFIG.CONFETTI);
