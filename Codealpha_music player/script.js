const tracks = [
  {
    title: "Kaadhale Kaadhale",
    artist: "Karthick Iyer",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/28/6d/35/286d3578-3449-df77-0482-4fab8da07b57/mzaf_1380101538728931709.plus.aac.p.m4a",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/a2/05/3f/a2053f00-d628-46e2-e5f3-79cfa5dad416/artwork.jpg/600x600bb.jpg"
  },
  {
    title: "Munbe Vaa",
    artist: "A.R. Rahman, Shreya Ghoshal & Naresh Iyer",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/16/ca/14/16ca14e9-0f3c-9aeb-9715-fecee97a3fa6/mzaf_9113554670412044969.plus.aac.p.m4a",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/7f/e5/dc/7fe5dcf4-1944-3266-9443-113a6c6fd2ac/8904337276584.jpg/600x600bb.jpg"
  },
  {
    title: "Mannipaaya",
    artist: "A.R. Rahman & Shreya Ghoshal",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9c/c4/57/9cc45762-a647-0e21-69c1-fb556d1c4d59/mzaf_13387588036698104024.plus.aac.p.m4a",
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e7/a7/d3/e7a7d310-63cd-89ff-e536-6e80d9c695e7/884977467253.jpg/600x600bb.jpg"
  }
];

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const playButton = document.getElementById("play");
const previousButton = document.getElementById("previous");
const nextButton = document.getElementById("next");
const volume = document.getElementById("volume");
const autoplay = document.getElementById("autoplay");
const playlist = document.getElementById("playlist");

let currentTrack = 0;

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${minutes}:${remainder.toString().padStart(2, "0")}`;
}

function loadTrack(index, play = false) {
  currentTrack = (index + tracks.length) % tracks.length;
  const track = tracks[currentTrack];

  audio.src = track.src;
  cover.src = track.cover;
  cover.alt = `${track.title} album cover`;
  title.textContent = track.title;
  artist.textContent = track.artist;
  progress.value = 0;
  currentTime.textContent = "0:00";

  document.querySelectorAll(".playlist button").forEach((button, i) => {
    button.classList.toggle("active", i === currentTrack);
  });

  if (play) audio.play();
}

function togglePlay() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

tracks.forEach((track, index) => {
  const button = document.createElement("button");
  button.textContent = `${track.title} - ${track.artist}`;
  button.addEventListener("click", () => loadTrack(index, true));
  playlist.appendChild(button);
});

playButton.addEventListener("click", togglePlay);
previousButton.addEventListener("click", () => loadTrack(currentTrack - 1, true));
nextButton.addEventListener("click", () => loadTrack(currentTrack + 1, true));

audio.addEventListener("play", () => {
  playButton.innerHTML = "&#10074;&#10074;";
  playButton.setAttribute("aria-label", "Pause");
});

audio.addEventListener("pause", () => {
  playButton.innerHTML = "&#9654;";
  playButton.setAttribute("aria-label", "Play");
});

audio.addEventListener("loadedmetadata", () => {
  duration.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (!Number.isFinite(audio.duration)) return;
  progress.value = (audio.currentTime / audio.duration) * 100;
  currentTime.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("ended", () => {
  if (autoplay.checked) loadTrack(currentTrack + 1, true);
});

progress.addEventListener("input", () => {
  if (Number.isFinite(audio.duration)) {
    audio.currentTime = (progress.value / 100) * audio.duration;
  }
});

volume.addEventListener("input", () => {
  audio.volume = volume.value / 100;
});

audio.volume = volume.value / 100;
loadTrack(0);
