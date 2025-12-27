let voices = [];

function loadVoices() {
    voices = speechSynthesis.getVoices();
    const voiceSelect = document.getElementById("voiceSelect");
    voiceSelect.innerHTML = "";

    voices.forEach((voice, i) => {
        let option = document.createElement("option");
        option.value = i;
        option.textContent = voice.name;
        voiceSelect.appendChild(option);
    });
}

speechSynthesis.onvoiceschanged = loadVoices;

function speakText() {
    let text = document.getElementById("text").value;
    if (!text) return alert("Enter text");

    let speech = new SpeechSynthesisUtterance(text);
    let voiceIndex = document.getElementById("voiceSelect").value;
    speech.voice = voices[voiceIndex];

    speech.rate = document.getElementById("speed").value;
    speech.pitch = document.getElementById("pitch").value;

    speechSynthesis.speak(speech);
}

function countChars() {
    document.getElementById("count").textContent =
        document.getElementById("text").value.length;
}

function copyText() {
    navigator.clipboard.writeText(document.getElementById("text").value);
    alert("Copied!");
}

function clearText() {
    document.getElementById("text").value = "";
    countChars();
}

document.getElementById("speed").oninput = e =>
    document.getElementById("speedVal").textContent = e.target.value + "x";

document.getElementById("pitch").oninput = e =>
    document.getElementById("pitchVal").textContent = e.target.value;
function downloadInfo() {
    alert(
        "MP3 download requires backend APIs like Google Cloud TTS.\n\nThis button is for UI demonstration."
    );
}
