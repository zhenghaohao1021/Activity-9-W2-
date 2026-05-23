const quoteElement = document.getElementById('quote');
const animationPlayer = document.getElementById('animation');
const nextQuoteButton = document.getElementById('next-quote');

const quotes = [
  {
    text: "Success is the sum of small efforts repeated day in and day out.",
    author: "Robert Collier",
    lottieSource: "https://lottie.host/c3262fa7-1b44-4383-94f2-dca91e3f4fe4/UHjNcnb4xb.json"
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    lottieSource: "https://lottie.host/4a0c3a58-40a7-42c4-b43f-e1bc507fb18e/Wb6JFifkGX.json"
  },
  {
    text: "Do not wait to strike till the iron is hot; but make it hot by striking.",
    author: "William Butler Yeats",
    lottieSource: "https://lottie.host/74327a17-2b72-447a-80d7-a2fa37ec9836/f4PYHjsotD.json"
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    lottieSource: "https://lottie.host/4e44f31f-fb99-4b0a-b844-1147b4fc2614/Q8TGIEOKTK.json"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    lottieSource: "https://lottie.host/ba292d9c-3736-4d64-9c1b-def1c6c053f9/pV6ECKiR3l.json"
  },
  {
    text: "The best way to predict the future is to create it.",
    author: "Peter Drucker",
    lottieSource: "https://lottie.host/a5a45c10-6132-490a-92b0-0c096441761e/KPAD4vm5eF.json"
  },
  {
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
    lottieSource: "https://lottie.host/1df1d6ce-1bb1-4e2d-bf96-0346fb5d6c9d/pCQTrNoAeO.json"
  },
  {
    text: "A life is not important except in the impact it has on other lives.",
    author: "Jackie Robinson",
    lottieSource: "https://lottie.host/50165456-7798-4fc9-8e93-24fd336a8774/iYVuFQvUwz.json"
  },
  {
    text: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.",
    author: "Marie Curie",
    lottieSource: "https://lottie.host/f71f6851-7f93-487e-944f-343bbb655cc8/rmZr5Tw09Q.json"
  },
  {
    text: "The only limit to our realization of tomorrow will be our doubts of today.",
    author: "Franklin D. Roosevelt",
    lottieSource: "https://lottie.host/2797e699-89ad-434c-afe0-1420d591cefa/jlEQ8ax8lb.json"
  },
  
];

const backgroundColors = [
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "linear-gradient(135deg, #ff7eb3 0%, #65d6ce 100%)",
  "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
  "linear-gradient(135deg, #96fbc4 0%, #f9f586 100%)",
  "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)"
];


var currentIndex = 0;
var currentColorIndex = -1;

function setQuote({ text, author, lottieSource }) {
  quoteElement.textContent = `${text} — ${author}`;
  if (lottieSource) {
    animationPlayer.setAttribute('src', lottieSource);
  }
  document.body.style.background = getRandomColor();
}

function getRandomColor() {
  var nextIndex = Math.floor(Math.random() * backgroundColors.length);
  while (nextIndex === currentColorIndex && backgroundColors.length > 1) {
    nextIndex = Math.floor(Math.random() * backgroundColors.length);
  }
  currentColorIndex = nextIndex;
  return backgroundColors[nextIndex];
}

function setQuote({ text, author, lottieSource }) {
  quoteElement.textContent = `${text} — ${author}`;
  if (lottieSource) {
    animationPlayer.setAttribute('src', lottieSource);
  }
  document.body.style.background = getRandomColor();
}

function showNextQuote() {
  currentIndex = (currentIndex + 1) % quotes.length;
  setQuote(quotes[currentIndex]);
}

nextQuoteButton.addEventListener('click', showNextQuote);
setQuote(quotes[currentIndex]);
