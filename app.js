const cards = [
  { category: "Greetings", portuguese: "Olá, tudo bem?", english: "Hi, how are you?" },
  { category: "Courtesy", portuguese: "Com licença.", english: "Excuse me." },
  { category: "Conversation", portuguese: "Pode repetir, por favor?", english: "Could you repeat that, please?" },
  { category: "Conversation", portuguese: "Não percebi.", english: "I didn’t understand." },
  { category: "At the café", portuguese: "Queria um café, se faz favor.", english: "I’d like an espresso, please." },
  { category: "At the restaurant", portuguese: "A conta, por favor.", english: "The bill, please." },
  { category: "Shopping", portuguese: "Quanto custa isto?", english: "How much does this cost?" },
  { category: "Directions", portuguese: "Onde fica a casa de banho?", english: "Where is the bathroom?" },
  { category: "Transport", portuguese: "Onde é a paragem de autocarro?", english: "Where is the bus stop?" },
  { category: "Goodbyes", portuguese: "Até amanhã!", english: "See you tomorrow!" },
];

const byId = (id) => document.getElementById(id);
const study = byId("study");
const flashcard = byId("flashcard");
const phrase = byId("phrase");
const summary = byId("summary");
const reviewList = byId("review-list");
const progress = byId("progress");
const shuffle = byId("shuffle");

let deck = [...cards];
let ratings = [];
let flipped = false;

function renderCard() {
  const card = deck[ratings.length];
  byId("category").textContent = card.category;
  const position = String(ratings.length + 1).padStart(2, "0");
  byId("card-number").textContent = position + " / " + cards.length;
  byId("card-language").textContent = flipped ? "English" : "Portuguese";
  phrase.textContent = flipped ? card.english : card.portuguese;
  phrase.lang = flipped ? "en" : "pt-PT";
  byId("flip-label").textContent = flipped ? "Flip for Portuguese" : "Flip for English";
  flashcard.classList.toggle("is-flipped", flipped);
}

function renderProgress() {
  const known = ratings.filter((rating) => rating === "known").length;
  progress.max = cards.length;
  progress.value = ratings.length;
  shuffle.disabled = ratings.length > 0;
  byId("progress-text").textContent = ratings.length + " of " + cards.length + " cards rated";
  byId("known-count").textContent = known;
  byId("review-count").textContent = ratings.length - known;
}

function showSummary() {
  const toReview = deck.filter((_, index) => ratings[index] === "review");
  byId("summary-text").textContent = toReview.length
    ? "You marked " + (cards.length - toReview.length) + " of " + cards.length + " expressions as known. Revisit the expressions below."
    : "You marked all " + cards.length + " expressions as known.";
  reviewList.replaceChildren();

  for (const card of toReview) {
    const item = document.createElement("li");
    const portuguese = document.createElement("span");
    const english = document.createElement("span");
    portuguese.lang = "pt-PT";
    portuguese.textContent = card.portuguese;
    english.textContent = card.english;
    item.append(portuguese, english);
    reviewList.append(item);
  }

  reviewList.hidden = toReview.length === 0;
  study.hidden = true;
  summary.hidden = false;
  byId("summary-title").focus();
}

function rateCard(rating) {
  ratings.push(rating);
  renderProgress();

  if (ratings.length === cards.length) {
    showSummary();
    return;
  }

  flipped = false;
  renderCard();
  flashcard.focus();
}

flashcard.addEventListener("click", () => {
  flipped = !flipped;
  renderCard();
});

shuffle.addEventListener("click", () => {
  for (let index = deck.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [deck[index], deck[other]] = [deck[other], deck[index]];
  }

  flipped = false;
  renderCard();
  flashcard.focus();
});

byId("known").addEventListener("click", () => rateCard("known"));
byId("review").addEventListener("click", () => rateCard("review"));
byId("restart").addEventListener("click", () => {
  deck = [...cards];
  ratings = [];
  flipped = false;
  renderCard();
  renderProgress();
  summary.hidden = true;
  study.hidden = false;
  flashcard.focus();
});

renderCard();
renderProgress();
