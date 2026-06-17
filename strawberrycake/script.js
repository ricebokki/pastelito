window.addEventListener("DOMContentLoaded", () => {

const songs = [

{
    title: "Eyes Off You",
    artist: "PRETTYMUCH",
    duration: "3:24",
    src: "music/eyes.mp3",
    cover: "./img/phases.png"
},

{
    title: "Cometas Por El Cielo",
    artist: "La Oreja de Van Gogh",
    duration: "3:40",
    src: "music/cometas.mp3",
    cover: "./img/cometa.png"
},

{
    title: "Summertime",
    artist: "My Chemical Romance",
    duration: "4:06",
    src: "music/summertime.mp3",
    cover: "./img/danger.png"
},

{
    title: "Human Nature",
    artist: "Michael Jackson",
    duration: "4:05",
    src: "music/nature.mp3",
    cover: "./img/thriller.png"
},

{
    title: "oh to be loved",
    artist: "JVKE",
    duration: "3:45",
    src: "music/loved.mp3",
    cover: "./img/loved.png"
},

{
    title: "Sweet",
    artist: "Cigarettes After Sex",
    duration: "4:51",
    src: "music/sweet.mp3",
    cover: "./img/cas.png"
},

{
    title: "When You Love Someone",
    artist: "DAY6",
    duration: "3:46 ",
    src: "music/someone.mp3",
    cover: "./img/moonrise.png"
},

{
    title: "UNDERSTAND",
    artist: "keshi",
    duration: "2:30",
    src: "music/understand.mp3",
    cover: "./img/gabriel.png"
},

{
    title: "Salvia",
    artist: "ataquemos",
    duration: "2:28",
    src: "music/salvia.mp3",
    cover: "./img/salvia.png"
},

{
    title: "Sanctuary",
    artist: "Joji",
    duration: "3:00",
    src: "music/sanctuary.mp3",
    cover: "./img/nectar.png"
},

{
    title: "How Deep Is Your Love",
    artist: "Bee Gees",
    duration: "4:05",
    src: "music/deep.mp3",
    cover: "./img/beegees.png"
},

{
    title: "Love Never Felt So Good",
    artist: "Michael Jackson",
    duration: "3:55",
    src: "music/lovemj.mp3",
    cover: "./img/xpace.png"
},

{
    title: "Falling In Love",
    artist: "Cigarettes After Sex",
    duration: "4:05",
    src: "music/falling.mp3",
    cover: "./img/cry.png"
},

{
    title: "Te Amo Y Mas",
    artist: "Diego Luna",
    duration: "2:36",
    src: "music/amo.mp3",
    cover: "./img/vida.png"
},

{
    title: "Coffee",
    artist: "BTS",
    duration: "4:20",
    src: "music/coffee.mp3",
    cover: "./img/rul82.png"
},

{
    title: "When It's Time",
    artist: "Green Day",
    duration: "3:23",
    src: "music/time.mp3",
    cover: "./img/american.png"
},

];

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const musicPrevBtn = document.getElementById("prev");
const musicNextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const playlist = document.getElementById("playlist");


// IMPORTANTE
if(
    !audio ||
    !playBtn ||
    !musicPrevBtn ||
    !musicNextBtn
){
    console.log("Player elements missing");
    return;
}

let songIndex = 0;

let isPlaying = false;

function loadSong(song){
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    cover.src = song.cover;
    renderPlaylist();
}

loadSong(songs[songIndex]);

function renderPlaylist(){

    playlist.innerHTML = "";

    songs.forEach((song,index)=>{

        const li = document.createElement("li");

        li.classList.add("song-item");

        if(index === songIndex){
            li.classList.add("active");
        }

        li.innerHTML = `
            <img src="${song.cover}" class="playlist-cover">

            <div class="song-details">

                <div class="song-title">
                    ${song.title}
                </div>

                <div class="song-artist">
                    ${song.artist}
                </div>

            </div>

            <div class="song-duration">
                ${song.duration}
            </div>
        `;

        li.addEventListener("click",()=>{

            songIndex = index;

            loadSong(songs[songIndex]);

            playSong();

        });

        playlist.appendChild(li);
    });
}

renderPlaylist();

function playSong(){
    audio.play();
    isPlaying = true;
}

function pauseSong(){
    audio.pause();
    isPlaying = false;
}

playBtn.addEventListener("click", () => {

    if(isPlaying){
        pauseSong();
    } else {
        playSong();
    }
});

musicNextBtn.addEventListener("click", () => {

    songIndex++;

    if(songIndex > songs.length - 1){

        songIndex = 0;
    }

    loadSong(songs[songIndex]);

    playSong();
});

musicPrevBtn.addEventListener("click", () => {

    songIndex--;

    if(songIndex < 0){

        songIndex = songs.length - 1;
    }

    loadSong(songs[songIndex]);

    playSong();
});

audio.addEventListener("timeupdate", () => {

    const progressPercent =
    (audio.currentTime / audio.duration) * 100 || 0;

    progress.value = progressPercent;

    progress.style.background =
    `linear-gradient(
        to right,
        #F2B2CA ${progressPercent}%,
        #F8E7EB ${progressPercent}%
    )`;

});

progress.addEventListener("input", () => {

    audio.currentTime =
    (progress.value / 100) * audio.duration;

    progress.style.background =
    `linear-gradient(
        to right,
        #F2B2CA ${progress.value}%,
        #F8E7EB ${progress.value}%
    )`;

});

audio.addEventListener("ended", () => {

    songIndex++;

    if(songIndex > songs.length - 1){

        songIndex = 0;
    }

    loadSong(songs[songIndex]);

    playSong();

});

});
