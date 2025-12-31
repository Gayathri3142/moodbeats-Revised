const songList = document.getElementById("songList");
const moodText = document.getElementById("mood");
const analyzing = document.getElementById("analyzing");

// Hidden audio player (NO UI, NO BAR)
const audioPlayer = new Audio();
audioPlayer.preload = "none";

const recommendations = {
  Love: [
    { name: "Aasai Oar Pulveli", file: "songs/Aasai-Oar-Pulveli.mp3" },
    { name: "Enna Sugam", file: "songs/Enna Sugam.mp3" },
    { name: "Kadhal Aasai", file: "songs/Kadhal-Aasai.mp3" },
    { name: "Uyirey", file: "songs/Uyirey.mp3" },
    { name: "Nenjam Ellam Kadhal", file: "songs/Nenjam-Ellam-Kadhal.mp3" },
    { name: "Mugai Mazhai", file: "songs/Mugai Mazhai.mp3" }
  ],
  Sad: [
  { name: "Netru Aval Irundhal", file: "songs/Netru Aval Irundhal.mp3" },
  { name: "Kannukulla", file: "songs/Kannukulla.mp3" },
  { name: "Enakenna Yaarum Illaye", file: "songs/Enakenna Yaarum Illaye.mp3" },
  { name: "Po Nee Po (The Pain of Love)", file: "songs/Po Nee Po (The Pain of Love).mp3" },
  { name: "Uyire Uyire", file: "songs/Uyire Uyire.mp3" }
],

  Folk: [
    { name: "Thalapathy Kacheri", file: "songs/Thalapathy Kacheri.mp3" },
    { name: "Jalabulajangu", file: "songs/Jalabulajangu-MassTamilan.dev.mp3" },
    { name: "Chumma Kizhi", file: "songs/Chumma-Kizhi-MassTamilan.io.mp3" },
    { name: "Coolie Disco", file: "songs/Coolie Disco.mp3" },
    { name: "Chikitu", file: "songs/Chikitu.mp3" }
  ]
};

function analyzeMood() {
  const fileInput = document.getElementById("fileInput");
  const file = fileInput.files[0];
  if (!file) return;

  analyzing.style.display = "block";
  moodText.style.display = "none";
  songList.innerHTML = "";

  const audioContext = new AudioContext();
  const reader = new FileReader();

  reader.onload = function () {
    audioContext.decodeAudioData(reader.result, buffer => {
      const data = buffer.getChannelData(0);
      let sum = 0;

      for (let i = 0; i < data.length; i++) {
        sum += Math.abs(data[i]);
      }

      const energy = sum / data.length;
      const duration = buffer.duration;

      let mood = "Love";

      if (energy < 0.1) {
        mood = "Sad";
      } else if (duration > 180) {
        mood = "Folk";
      } else {
        mood = "Love";
      }

      setTimeout(() => showMood(mood), 1200);
    });
  };

  reader.readAsArrayBuffer(file);
}

function showMood(mood) {
  analyzing.style.display = "none";
  moodText.style.display = "block";

  moodText.textContent =
    mood === "Love" ? "❤️ Love" :
    mood === "Sad" ? "😔 Sad" :
    "🌾 Folk";

  loadRecommendations(mood);
}

function loadRecommendations(mood) {
  songList.innerHTML = "";

  if (!recommendations[mood] || recommendations[mood].length === 0) {
    songList.innerHTML = "<div>No songs available for this mood</div>";
    return;
  }

  recommendations[mood].forEach(song => {
    const div = document.createElement("div");
    div.className = "song";
    div.style.cursor = "pointer";
    div.style.fontWeight = "600";

    div.innerHTML = `▶️ ${song.name}`;

    div.onclick = () => {
      audioPlayer.pause();
      audioPlayer.src = song.file;
      audioPlayer.play();
    };

    songList.appendChild(div);
  });
}
