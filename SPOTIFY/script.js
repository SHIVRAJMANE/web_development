console.log('welcome to Spotify')


// Initialize the variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let songItems = Array.from(document.getElementsByClassName('songitem'));

let songs = [
{songName: "Vikram",filePath: "songs/1.mp", coverPath: "covers/1.jpg"},
{songName: "Premalu",filePath: "songs/2.mp", coverPath: "covers/2.jpg"},
{songName: "marco Tony",filePath: "songs/3.mp", coverPath: "covers/3.jpg"},
{songName: "Killing Jija",filePath: "songs/4.mp", coverPath: "covers/4.jpg"},
{songName: "Papa meri jaan",filePath: "songs/5.mp", coverPath: "covers/5.jpg"},
{songName: "Rolex",filePath: "songs/6.mp", coverPath: "covers/6.jpg"},
{songName: "Vellake",filePath: "songs/7.mp", coverPath: "covers/7.jpg"},
{songName: "Sahho",filePath: "songs/8.mp", coverPath: "covers/8.jpg"},
{songName: "Yung DSA",filePath: "songs/9.mp", coverPath: "covers/9.jpg"},
{songName: "Tarara",filePath: "songs/10.mp", coverPath: "covers/10.jpg"}
]

songItems.forEach((element, i) => {
    element.getElementsByTagName('img')[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});
// audioElement.play();

// Handle play/pause click
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime <= 0)
    {
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
    }
    else
    {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
});

// Listen to events
audioElement.addEventListener('timeupdate', () => {
  
  //update Seekbar
    progress = parseInt (audioElement.currentTime/audioElement.duration * 100);
    myProgressBar.value = progress;

});

myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
});

const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('SongItemPlay')).forEach((element)=>{
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
  })

}
    Array.from(document.getElementsByClassName('SongItemPlay')).forEach((element)=>{
    element.addEventListener('click', (e)=>{
        makeAllPlays();
        index = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = 'songs/3.mp3';
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    })
})