const quoteText = document.querySelector(".quote");
const authorText = document.querySelector(".author");
// the generate button in HTML uses class="new", not id="new"
const newBtn = document.querySelector(".new");
const copyBtn = document.getElementById("copy");
const speakBtn = document.getElementById("speak");

async function getQuote() {
  try {
    quoteText.textContent = "Loading quote...";
    authorText.textContent = "";
    const res = await fetch("https://api.quotable.io/random");
    if (!res.ok) throw new Error(`Quote API error: ${res.status}`);
    const data = await res.json();
    console.log(data);
    quoteText.textContent = `"${data.content}"`;
    authorText.textContent = `— ${data.author}`;
  } catch (err) {
    console.error("Failed to load quote:", err);
    quoteText.textContent = "Could not load quote.";
    authorText.textContent = "";
  }
}

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(
    `${quoteText.textContent} ${authorText.textContent}`
  );
  copyBtn.appendChild(document.createElement("span")).textContent = "✓";
  setTimeout(() => {
    copyBtn.removeChild(copyBtn.lastChild);
  }, 1500);
});

speakBtn.addEventListener("click", () => {
  const utterance = new SpeechSynthesisUtterance(
    `${quoteText.textContent} by ${authorText.textContent}`
  );
  speechSynthesis.speak(utterance);
});

newBtn.addEventListener("click", getQuote);

// Load a quote on start
getQuote();
