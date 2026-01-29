document.addEventListener("DOMContentLoaded", () => {
  const TPT_URL = "https://www.teacherspayteachers.com/store/alma-english";

  const CATEGORIES = [
    { name: "Choose & Tell", prompts: [
      "Work quietly or talk while working?",
      "Try again or ask for help?",
      "Read a book or draw a picture?",
      "Finish fast or do your best?",
      "Play first or work first?",
      "Listen or talk?",
      "Help a friend or work alone?",
      "Sit still or move your body?",
      "Practice or give up?",
      "Share or keep?"
    ]},
    { name: "What Would You Do?", prompts: [
      "A friend is sad. What would you do?",
      "You make a mistake. What would you do?",
      "You don’t know the answer. What would you do?",
      "Someone is alone at recess. What would you do?",
      "You feel angry. What would you do?",
      "You feel nervous to answer. What would you do?",
      "A friend needs help. What would you do?",
      "Someone takes your turn. What would you do?",
      "You finish early. What would you do?",
      "You don’t like the rule. What would you do?"
    ]},
    { name: "Finish the Sentence", prompts: [
      "Finish the sentence: A good friend …",
      "Finish the sentence: Learning is easier when …",
      "Finish the sentence: I feel proud when …",
      "Finish the sentence: I try again when …",
      "Finish the sentence: School is fun when …",
      "Finish the sentence: I am kind when …",
      "Finish the sentence: I listen when …",
      "Finish the sentence: I learn best when …",
      "Finish the sentence: I feel brave when …",
      "Finish the sentence: I help others by …"
    ]},
    { name: "Better Choice", prompts: [
      "Which is the better choice: Sharing OR grabbing?",
      "Which is the better choice: Listening OR shouting?",
      "Which is the better choice: Trying OR giving up?",
      "Which is the better choice: Helping OR laughing?",
      "Which is the better choice: Waiting OR pushing?",
      "Which is the better choice: Calm body OR wild body?",
      "Which is the better choice: Kind words OR mean words?",
      "Which is the better choice: Practice OR quit?",
      "Which is the better choice: Raise your hand OR shout out?",
      "Which is the better choice: Clean up OR leave mess?"
    ]},
    { name: "Think About Class", prompts: [
      "What helps kids learn in class?",
      "What makes class noisy?",
      "What makes class calm?",
      "What helps you focus?",
      "What helps your teacher?",
      "What helps group work?",
      "What makes learning hard?",
      "What helps learning feel fun?",
      "What helps you listen?",
      "What helps you finish work?"
    ]},
    { name: "Feelings → Action", prompts: [
      "When you feel mad, what helps?",
      "When you feel scared, what helps?",
      "When you feel happy, what helps?",
      "When you feel stuck, what helps?",
      "When you feel excited, what helps?",
      "When you feel tired, what helps?",
      "When you feel sad, what helps?",
      "When you feel proud, what helps?",
      "When you feel nervous, what helps?",
      "When you feel calm, what helps?"
    ]},
    { name: "I Can Figure It Out", prompts: [
      "What can you try today?",
      "What can you learn today?",
      "What can you fix?",
      "Who can you help today?",
      "What can you practice?",
      "What helps you listen?",
      "What helps you wait?",
      "What can you share?",
      "What helps you stay calm?",
      "What hard thing can you try?"
    ]},
    { name: "Yes or No + Think", prompts: [
      "Is sharing important?",
      "Is it okay to make mistakes?",
      "Is helping others good?",
      "Is learning hard sometimes?",
      "Is listening important?",
      "Is trying important?",
      "Is being kind important?",
      "Is waiting hard sometimes?",
      "Is practice helpful?",
      "Is helping a friend good?"
    ]},
    { name: "Today I Noticed", prompts: [
      "What did you notice today?",
      "What did you learn today?",
      "What did you try today?",
      "Who did you help today?",
      "What are you proud of today?",
      "When did you listen well today?",
      "When did you stay calm today?",
      "What did you share today?",
      "What did you practice today?",
      "What did you finish today?"
    ]},
    { name: "Draw & Write One Word", prompts: [
      "Draw something that helps learning.",
      "Draw a good choice.",
      "Draw a kind action.",
      "Draw a feeling.",
      "Draw something you tried.",
      "Draw something you learned.",
      "Draw a friend helping.",
      "Draw something that makes you calm.",
      "Draw a classroom rule.",
      "Draw something you are proud of."
    ]}
  ];

  // DOM
  const home = document.getElementById("home");
  const viewer = document.getElementById("viewer");

  const grid = document.getElementById("grid");
  const mixBtn = document.getElementById("mixBtn");

  const moreBtn = document.getElementById("moreBtn");
  const backBtn = document.getElementById("backBtn");

  const counterBtn = document.getElementById("counterBtn");
  const counterText = document.getElementById("counterText");
  const listPanel = document.getElementById("listPanel");

  const questionText = document.getElementById("questionText");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  // State
  let mode = "category"; // category | mix
  let catIndex = 0;
  let qIndex = 0;
  let lastMixCat = -1;

  function showHome(){
    viewer.classList.add("hidden");
    home.classList.remove("hidden");
    listPanel.classList.add("hidden");
  }

  function showViewer(){
    home.classList.add("hidden");
    viewer.classList.remove("hidden");
  }

  function setDisabled(btn, disabled){
    btn.disabled = disabled;
  }

  function buildMenu(){
    grid.innerHTML = "";
    CATEGORIES.forEach((c, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "cat";
      b.textContent = c.name;
      b.addEventListener("click", () => startCategory(idx));
      grid.appendChild(b);
    });
  }

  function buildList(){
    const cat = CATEGORIES[catIndex];
    listPanel.innerHTML = "";
    cat.prompts.forEach((p, i) => {
      const item = document.createElement("div");
      item.className = "item";
      item.textContent = `${i+1}. ${p}`;
      item.addEventListener("click", () => {
        qIndex = i;
        listPanel.classList.add("hidden");
        renderCategory();
      });
      listPanel.appendChild(item);
    });
  }

  function startCategory(idx){
    mode = "category";
    catIndex = idx;
    qIndex = 0;

    // Category mode UI
    prevBtn.style.display = "";
    counterBtn.style.display = "";
    listPanel.classList.add("hidden");

    showViewer();
    buildList();
    renderCategory();
  }

  function renderCategory(){
    const cat = CATEGORIES[catIndex];
    const total = cat.prompts.length;

    qIndex = Math.max(0, Math.min(qIndex, total - 1));
    questionText.textContent = cat.prompts[qIndex];
    counterText.textContent = `${qIndex + 1} of ${total}`;

    setDisabled(prevBtn, qIndex === 0);
    setDisabled(nextBtn, qIndex === total - 1);
  }

  function startMix(){
    mode = "mix";
    showViewer();

    // Mix UI: no list, no previous
    prevBtn.style.display = "none";
    counterBtn.style.display = "none";
    listPanel.classList.add("hidden");

    renderMix();
  }

  function pickMixCat(){
    let idx = Math.floor(Math.random() * CATEGORIES.length);
    while (idx === lastMixCat) idx = Math.floor(Math.random() * CATEGORIES.length);
    return idx;
  }

  function renderMix(){
    const cIdx = pickMixCat();
    lastMixCat = cIdx;

    const cat = CATEGORIES[cIdx];
    const pIdx = Math.floor(Math.random() * cat.prompts.length);

    questionText.textContent = cat.prompts[pIdx];
    setDisabled(nextBtn, false);
  }

  // Events
  moreBtn.addEventListener("click", () => window.open(TPT_URL, "_blank", "noopener,noreferrer"));
  backBtn.addEventListener("click", showHome);

  counterBtn.addEventListener("click", () => {
    listPanel.classList.toggle("hidden");
  });

  prevBtn.addEventListener("click", () => {
    if (mode !== "category") return;
    qIndex--;
    renderCategory();
  });

  nextBtn.addEventListener("click", () => {
    if (mode === "mix") return renderMix();
    qIndex++;
    renderCategory();
  });

  mixBtn.addEventListener("click", startMix);

  // Close list if click outside
  document.addEventListener("click", (e) => {
    if (listPanel.classList.contains("hidden")) return;
    const clickedInside = listPanel.contains(e.target) || counterBtn.contains(e.target);
    if (!clickedInside) listPanel.classList.add("hidden");
  });

  // Init
  buildMenu();
  showHome();
});