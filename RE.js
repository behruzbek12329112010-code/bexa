const prevButton = document.getElementById("prev");

const nextButton = document.getElementById("next");
const repeatButton = document.getElementById("repeat");
const audio = document.getElementById("audio");
const songImage = document.getElementById("song-image");
const songName = document.getElementById("song-name");
const songArtist = document.getElementById("song-artist");
const pauseButton = document.getElementById("pause");
const playButton = document.getElementById("play");
const playlistButton = document.getElementById("playlist");
const maxDuration = document.getElementById("max-duration");
const currentTimeRef = document.getElementById("current-time");
const progressBar = document.getElementById("progress-bar");
const playlistContainer = document.getElementById("playlist-container");
const closeButton = document.getElementById("close-button");
const playlistSongs = document.getElementById("playlist-songs");
const currentProgress = document.getElementById("current-progress");

let index = 0;
const songsList = [
  {
    name: "B  E  X A",
    link: "js14/uzeyir-mehdizade-o-menim-olmalidir.mp3",
    artist: "Uzeyir Mehdizade",
    image: "data:image/jpeg;base64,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",
  },
  {
    name: "BEXA lvl",
    link: "Uzeyir_Mehdizade-Anlasildi.mp3", 
    artist: "Uzeyir Mehdizade",
    image: "data:image/jpeg;base64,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",
  },
  {
    name: "BEXA one",
    link: "Uzeyir_Mehdizade-Anlasildi.mp3", 
    artist: "Uzeyir Mehdizade",
    image: "https://www.shutterstock.com/image-vector/remix-grunge-brush-stroke-word-600w-1636661941.jpg",
  },
  {
    name: "BEXA ucc",
    link: "Uzeyir_Mehdizade-Anlasildi.mp3", 
    artist: "Uzeyir Mehdizade",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThcnXWRvfNxPY7ErLHFISKXZ3MeLUth16G_rnr0ajQvQ&s",
  },
   {
    name: "BEXA rek",
    link: "Uzeyir_Mehdizade-Anlasildi.mp3", 
    artist: "Uzeyir Mehdizade",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlR3t7vaAeffHxZl_Qe0VbTNcrJV7Gt-_seekoBbvY&s",
  },
   {
    name: "BEXA svs",
    link: "Uzeyir_Mehdizade-Anlasildi.mp3", 
    artist: "Uzeyir Mehdizade",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlyFMIgzgn8GrukvceRCv-eJuIqBg51FDQ4cmljFkW&s",
  },
   {
    name: "BEXA world",
    link: "Uzeyir_Mehdizade-Anlasildi.mp3", 
    artist: "Uzeyir Mehdizade",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfAvRZgVfYpVXXqj8oJt4MxqlkvlEpftWntw4b3pmucw&s",
  },
   {
    name: "BEXA kaka",
    link: "Uzeyir_Mehdizade-Anlasildi.mp3", 
    artist: "Uzeyir Mehdizade",
    image: "https://radiopotok.ru/f/station/512/1901.png",
  },
   {
    name: "BEXA ufc",
    link: "Uzeyir_Mehdizade-Anlasildi.mp3", 
    artist: "Uzeyir Mehdizade",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOeODEs1x9WdiOtDsLrtm2KPSi7v5m1ih5VGqcfobOSg&s",
  },
   {
    name: "BEXA mma",
    link: "Uzeyir_Mehdizade-Anlasildi.mp3", 
    artist: "Uzeyir Mehdizade",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb-BBRAYcn2Fc_7REn42wf2Y7kpi1dRxq6HVOv6N0Msg&s",
  },
   {
    name: "BEXA swich",
    link: "Uzeyir_Mehdizade-Anlasildi.mp3", 
    artist: "Uzeyir Mehdizade",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTne8j11-B2RtJxTOJ7j-_8q04itgDE2nurdCMxJpbCjw&s",
  },
  

];

const setSong = (arrayIndex) => {
  let { name, link, artist, image } = songsList[arrayIndex];
  audio.src = link;
  songName.innerHTML = name;
  songArtist.innerHTML = artist;
  songImage.src = image;
  
  audio.onloadedmetadata = () => {
    maxDuration.innerText = timeFormatter(audio.duration);
  };
};

const timeFormatter = (timeInput) => {
  let minute = Math.floor(timeInput / 60);
  minute = minute < 10 ? "0" + minute : minute;
  let second = Math.floor(timeInput % 60);
  second = second < 10 ? "0" + second : second;
  return `${minute}:${second}`;
};

const playAudio = () => {
  audio.play().catch(error => {
    console.log("Musiqa ijro etilmadi. Avval sahifani bir marta bosing:", error);
  });
  pauseButton.classList.remove("hide");
  playButton.classList.add("hide");
};

const pauseAudio = () => {
  audio.pause();
  pauseButton.classList.add("hide");
  playButton.classList.remove("hide");
};


const selectSongFromPlaylist = (arrayIndex) => {
  index = arrayIndex;
  setSong(index);
  playAudio();
};

const nextSong = () => {
  index = (index === songsList.length - 1) ? 0 : index + 1;
  setSong(index);
  playAudio();
};

const previousSong = () => {
  index = (index === 0) ? songsList.length - 1 : index - 1;
  setSong(index);
  playAudio();
};

playButton.addEventListener("click", playAudio);
pauseButton.addEventListener("click", pauseAudio);
nextButton.addEventListener("click", nextSong);
prevButton.addEventListener("click", previousSong);

audio.onended = () => {
  nextSong();
};

repeatButton.addEventListener("click", () => {
  if (repeatButton.classList.contains("active")) {
    repeatButton.classList.remove("active");
    audio.loop = false;
  } else {
    repeatButton.classList.add("active");
    audio.loop = true;
  }
});
progressBar.addEventListener("click", (event) => {
  let coordStart = progressBar.getBoundingClientRect().left;
  let coordEnd = event.clientX || (event.touches && event.touches[0].clientX);
  let progress = (coordEnd - coordStart) / progressBar.offsetWidth;

  currentProgress.style.width = progress * 100 + "%";
  audio.currentTime = progress * audio.duration;
  playAudio();
});

audio.addEventListener("timeupdate", () => {
  currentTimeRef.innerText = timeFormatter(audio.currentTime);
  if (audio.duration) {
    currentProgress.style.width = (audio.currentTime / audio.duration) * 100 + "%";
  }
});


const initializePlaylist = () => {
  playlistSongs.innerHTML = "";
  songsList.forEach((song, i) => {
    playlistSongs.innerHTML += `
      <li class='playlistSong' onclick='selectSongFromPlaylist(${i})'>
        <div class="playlist-image-container">
            <img src="${song.image}"/>
        </div>
        <div class="playlist-song-details">
            <span id="playlist-song-name">${song.name}</span>
            <span id="playlist-song-artist-album">${song.artist}</span>
        </div>
      </li>`;
  });
};

playlistButton.addEventListener("click", () => playlistContainer.classList.remove("hide"));
closeButton.addEventListener("click", () => playlistContainer.classList.add("hide"));

window.onload = () => {
  setSong(index);
  initializePlaylist();
};