const oracleCards = [
  {
    name: "The Beginning",
    title: "การเริ่มต้นใหม่",
    desc: "ช่วงเวลาแห่งการเริ่มต้นใหม่ที่สดใส เปรียบเสมือนแสงแรกของวัน จงกล้าที่จะก้าวเดินออกจากจุดเดิม โอกาสใหม่ๆ กำลังรอคุณอยู่",
    keywords: ["เริ่มต้น", "ความหวัง", "โอกาส"],
    icon: "🌱",
  },
  {
    name: "Inner Wisdom",
    title: "ปัญญาภายใน",
    desc: "คำตอบที่คุณตามหาไม่ได้อยู่ข้างนอก แต่อยู่ภายในใจของคุณเอง ลองหยุดพักและฟังเสียงหัวใจตัวเองดูบ้าง",
    keywords: ["สติ", "สมาธิ", "ความสงบ"],
    icon: "🧘",
  },
  {
    name: "Transformation",
    title: "การเปลี่ยนแปลง",
    desc: "การเปลี่ยนแปลงครั้งใหญ่กำลังจะมาถึง อย่ากลัวที่จะปล่อยวางสิ่งเก่าๆ เพื่อต้อนรับสิ่งใหม่ที่ดีกว่า",
    keywords: ["เปลี่ยนแปลง", "เติบโต", "ปล่อยวาง"],
    icon: "🦋",
  },
  {
    name: "Abundance",
    title: "ความอุดมสมบูรณ์",
    desc: "ความสำเร็จและความมั่งคั่งกำลังหลั่งไหลเข้ามาหาคุณ จงเปิดใจรับและแบ่งปันความสุขนี้ให้ผู้อื่น",
    keywords: ["ร่ำรวย", "สำเร็จ", "แบ่งปัน"],
    icon: "💎",
  },
  {
    name: "Healing",
    title: "การเยียวยา",
    desc: "ถึงเวลาดูแลรักษาใจและกายของตัวเอง ให้เวลากับการพักผ่อนและฟื้นฟูพลังงาน",
    keywords: ["รักษา", "พักผ่อน", "ฟื้นฟู"],
    icon: "🌿",
  },
  {
    name: "Strength",
    title: "ความเข้มแข็ง",
    desc: "คุณมีความแข็งแกร่งมากกว่าที่คุณคิด อุปสรรคที่เข้ามาเป็นเพียงบททดสอบที่จะทำให้คุณเก่งขึ้น",
    keywords: ["อดทน", "กล้าหาญ", "พลัง"],
    icon: "🦁",
  },
  {
    name: "Harmony",
    title: "ความสมดุล",
    desc: "หาจุดสมดุลในชีวิต ไม่ตึงหรือหย่อนจนเกินไป ความสุขที่แท้จริงเกิดจากความพอดี",
    keywords: ["สมดุล", "พอดี", "สงบสุข"],
    icon: "⚖️",
  },
  {
    name: "Love",
    title: "ความรัก",
    desc: "ความรักอยู่รอบตัวคุณ เปิดใจให้กว้าง ความสัมพันธ์ที่ดีจะนำพาความสุขมาให้",
    keywords: ["รัก", "เมตตา", "ความสัมพันธ์"],
    icon: "❤️",
  },
];

const deckPile = document.getElementById("deck-pile");
const cardStage = document.getElementById("card-stage");
const readingArea = document.getElementById("reading-area");
const revealedCard = document.getElementById("revealed-card");

// Elements to update
const cardName = document.getElementById("card-name");
const cardTitle = document.getElementById("card-title");
const cardDesc = document.getElementById("card-desc");
const cardImg = document.getElementById("card-img");
const keywordsContainer = document.querySelector(".keywords");

deckPile.addEventListener("click", drawCard);

function drawCard() {
  // 1. Randomly select a card
  const randomIndex = Math.floor(Math.random() * oracleCards.length);
  const card = oracleCards[randomIndex];

  // 2. Animate Deck (Simple scale effect handled by CSS hover, maybe add a shake here?)
  deckPile.style.transform = "scale(0.95)";
  setTimeout(() => {
    deckPile.style.transform = "scale(1)";

    // 3. Hide Stage, Show Reading
    cardStage.classList.add("hidden");
    readingArea.classList.remove("hidden");

    // 4. Update Content
    updateCardContent(card);
  }, 200);
}

function updateCardContent(card) {
  cardName.textContent = card.name;
  cardTitle.textContent = card.title;
  cardDesc.textContent = card.desc;
  cardImg.textContent = card.icon; // Using emoji as icon for now

  // Update keywords
  keywordsContainer.innerHTML = "";
  card.keywords.forEach((keyword) => {
    const span = document.createElement("span");
    span.textContent = keyword;
    keywordsContainer.appendChild(span);
  });
}

function resetReading() {
  readingArea.classList.add("hidden");
  cardStage.classList.remove("hidden");

  // Reset animations if needed
  revealedCard.style.animation = "none";
  revealedCard.offsetHeight; /* trigger reflow */
  revealedCard.style.animation = "flipIn 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
}
