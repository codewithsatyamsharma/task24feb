
const musicContainer = document.querySelector('.music-container');
const playBtn = document.querySelector('#play');
const prevBtn = document.querySelector('#prev');
const nextBtn = document.querySelector('#next');
const audio = document.querySelector('#audio');
const title = document.querySelector('#title');
const artist = document.querySelector('#artist');

const playlistList = document.querySelector('#playlist-list');

const songs = [
    { title: "Chill Vibes", artist: "BeatMaker", file: "music/song1.mp3"  },
    { title: "Focus Flow", artist: "LoFi Guy", file: "music/song2.mp3"  },
    { title: "Upbeat Pop", artist: "PopStar", file: "music/song3.mp3"  },
    { title: "Acoustic Sunset", artist: "Guitarist", file: "music/song4.mp3" },
    { title: "Night Drive", artist: "SynthWave", file: "music/song5.mp3" }
];


let songIndex = 0;


function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.file;
    
    highlightPlaylist();
}


function buildPlaylist() {
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.innerText = `${song.title} - ${song.artist}`;
        
        li.addEventListener('click', () => {
            songIndex = index;
            loadSong(songs[songIndex]);
            playSong();
        });
        playlistList.appendChild(li);
    });
}


function playSong() {
    musicContainer.classList.add('playing');
    playBtn.innerText = '⏸️'; 
    audio.play();
}

function pauseSong() {
    musicContainer.classList.remove('playing');
    playBtn.innerText = '▶️';
    audio.pause();
}


function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1; 
    }
    loadSong(songs[songIndex]);
    playSong();
}

function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0; 
    }
    loadSong(songs[songIndex]);
    playSong();
}


function highlightPlaylist() {
    const items = playlistList.querySelectorAll('li');
    items.forEach(item => item.classList.remove('active-song'));
    items[songIndex].classList.add('active-song');
}


playBtn.addEventListener('click', () => {
    const isPlaying = musicContainer.classList.contains('playing');
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);


audio.addEventListener('ended', nextSong);


buildPlaylist();
loadSong(songs[songIndex]);