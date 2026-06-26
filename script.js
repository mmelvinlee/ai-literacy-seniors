const responses = {
  weather: "I can't check live weather, but you can ask Siri or Google Assistant — just say 'Hey Siri, what's the weather today?'",
  hello: "Hello! I'm a simple AI assistant. I'm here to help you learn about technology.",
  ai: "AI stands for Artificial Intelligence. It's a computer that can learn and answer questions — just like I'm doing now!",
  help: "Of course! You can ask me what AI is, whether it's safe, or just say hello.",
  default: "That's a great question! A real AI assistant like Siri, Alexa, or ChatGPT could answer that for you. Try asking them!",
};

function handleQuestion() {
  const input = document.getElementById("user-input");
  const responseArea = document.getElementById("response-area");
  const question = input.value.trim().toLowerCase();

  if (!question) return;

  let reply = responses.default;
  for (const keyword of Object.keys(responses)) {
    if (question.includes(keyword)) {
      reply = responses[keyword];
      break;
    }
  }

  responseArea.textContent = "AI says: " + reply;
  responseArea.classList.add("visible");
  input.value = "";
  input.focus();
}

document.getElementById("user-input").addEventListener("keydown", function (e) {
  if (e.key === "Enter") handleQuestion();
});
