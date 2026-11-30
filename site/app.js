"use strict";

// Estado e regras: specs/001-study-flashcards/data-model.md
const MIN_CARDS = 8;

const cards = window.CARDS;
const els = {};
const session = {
  order: [],
  position: 0,
  flipped: false,
  seenBack: false,
  marks: new Map(), // Card.id -> "known" | "review"
  view: "study"
};

// ---------- Dados ----------

function isText(value) {
  return typeof value === "string" && value.trim() !== "";
}

function isValidDeck(deck) {
  if (!Array.isArray(deck) || deck.length < MIN_CARDS) return false;
  const ids = new Set();
  for (const card of deck) {
    if (!card || !isText(card.id) || !isText(card.front) || !isText(card.back)) return false;
    if (ids.has(card.id)) return false;
    ids.add(card.id);
  }
  return true;
}

function currentCard() {
  return cards[session.order[session.position]];
}

function shuffledOrder(previous) {
  let next;
  do {
    next = previous.slice();
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
  } while (next.every((value, i) => value === previous[i]));
  return next;
}

// ---------- Render ----------

function render() {
  els.study.hidden = session.view !== "study";
  els.summary.hidden = session.view !== "summary";
  if (session.view === "study") renderStudy();
  else renderSummary();
}

// Troca de cartão sem rotação, para nunca mostrar o verso do cartão seguinte.
function renderInstantly() {
  els.card.classList.add("no-anim");
  render();
  void els.card.offsetWidth; // força o reflow antes de reativar a transição
  els.card.classList.remove("no-anim");
}

function renderStudy() {
  const card = currentCard();
  const total = session.order.length;
  const position = session.position + 1;

  els.progressText.textContent = `${position} / ${total}`;
  els.progressBar.max = total;
  els.progressBar.value = position;

  els.cardFront.textContent = card.front;
  els.cardBack.textContent = card.back;
  els.card.classList.toggle("is-flipped", session.flipped);
  els.card.setAttribute(
    "aria-label",
    session.flipped
      ? `Resposta: ${card.back}. Ativar para ver a pergunta.`
      : `Pergunta: ${card.front}. Ativar para ver a resposta.`
  );

  els.hint.textContent = session.seenBack
    ? "Sabias a resposta?"
    : "Toca no cartão para ver a resposta.";
  els.markKnown.disabled = !session.seenBack;
  els.markReview.disabled = !session.seenBack;
}

function renderSummary() {
  const reviewCards = session.order
    .map((index) => cards[index])
    .filter((card) => session.marks.get(card.id) === "review");
  const knownCount = session.order.length - reviewCards.length;

  els.knownCount.textContent = knownCount;
  els.knownLabel.textContent = knownCount === 1 ? "sabido" : "sabidos";
  els.reviewCount.textContent = reviewCards.length;

  els.reviewList.replaceChildren(
    ...reviewCards.map((card) => {
      const item = document.createElement("li");
      item.textContent = card.front;
      return item;
    })
  );
  els.reviewEmpty.hidden = reviewCards.length > 0;
}

function announce(message) {
  els.live.textContent = "";
  // Pequeno atraso para que mensagens repetidas voltem a ser anunciadas.
  setTimeout(() => {
    els.live.textContent = message;
  }, 50);
}

function announceCard() {
  announce(`Cartão ${session.position + 1} de ${session.order.length}`);
}

// ---------- Ações ----------

function startSession(order) {
  session.order = order;
  session.position = 0;
  session.flipped = false;
  session.seenBack = false;
  session.marks = new Map();
  session.view = "study";
  renderInstantly();
}

function flipCard() {
  session.flipped = !session.flipped;
  session.seenBack = true;
  render();
}

function markCard(mark) {
  if (!session.seenBack) return;
  session.marks.set(currentCard().id, mark);

  if (session.position < session.order.length - 1) {
    session.position += 1;
    session.flipped = false;
    session.seenBack = false;
    renderInstantly();
    els.card.focus();
    announceCard();
  } else {
    session.view = "summary";
    render();
    els.summaryTitle.focus();
    announce(`Resumo: ${els.knownCount.textContent} ${els.knownLabel.textContent}, ${els.reviewCount.textContent} a rever`);
  }
}

function restart(order) {
  startSession(order);
  els.card.focus();
  announceCard();
}

// ---------- Arranque ----------

function cacheElements() {
  const byId = (id) => document.getElementById(id);
  Object.assign(els, {
    error: byId("error"),
    study: byId("study"),
    summary: byId("summary"),
    progressText: byId("progress-text"),
    progressBar: byId("progress-bar"),
    card: byId("card"),
    cardFront: byId("card-front-text"),
    cardBack: byId("card-back-text"),
    hint: byId("hint"),
    markKnown: byId("mark-known"),
    markReview: byId("mark-review"),
    summaryTitle: byId("summary-title"),
    knownCount: byId("known-count"),
    knownLabel: byId("known-label"),
    reviewCount: byId("review-count"),
    reviewList: byId("review-list"),
    reviewEmpty: byId("review-empty"),
    live: byId("live")
  });
}

function bindEvents() {
  els.card.addEventListener("click", flipCard);
  els.markKnown.addEventListener("click", () => markCard("known"));
  els.markReview.addEventListener("click", () => markCard("review"));
  document.getElementById("restart").addEventListener("click", () => restart(session.order));
  for (const id of ["shuffle-study", "shuffle-summary"]) {
    document.getElementById(id).addEventListener("click", () => restart(shuffledOrder(session.order)));
  }
}

function init() {
  cacheElements();
  if (!isValidDeck(cards)) {
    els.study.hidden = true;
    els.error.textContent =
      `Não foi possível carregar o baralho: são precisos pelo menos ${MIN_CARDS} cartões, ` +
      "cada um com id único, frente e verso (ver cards.js).";
    els.error.hidden = false;
    return;
  }
  bindEvents();
  startSession(cards.map((_, index) => index));
}

init();
