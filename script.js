const songs = [
  { 
    songSrc:"./songs/Aaya Re Toofan (PenduJatt.Com.Se).mp3",
    name: "Aaya Re Toofan",
    artist: "Arijit Singh",
    banner: "https://c.saavncdn.com/394/Aaya-Re-Toofan-From-Chhaava-Hindi-2025-20250206131524-500x500.jpg"
  },
  { 
    songSrc:"./songs/Akeli Laila (PenduJatt.Com.Se).mp3",
    name: "Akeli Laila",
    artist: "Neha Kakkar",
    banner: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEaCy36zxBf56ypDymhqdxUtanT408P2brlg&s"
  },
  {
    songSrc:"./songs/Arjan Vailly Ne.mp3",
    name: "Arjan Vailly",
    artist: "Manan Bhardwaj",
    banner: "https://i1.sndcdn.com/artworks-OtDzzjuq0MNHspA1-QWzxdg-t500x500.jpg"
  },
  {
    songSrc:"./songs/Barbaad (PenduJatt.Com.Se).mp3",
    name: "Barbaad",
    artist: "B Praak",
    banner: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-KmhVUkh5Pxcd6OtQENA9qdppxGOfoC5taA&s"
  },
  {
    songSrc:"./songs/Brahmakalasha (PenduJatt.Com.Se).mp3",
    name: "Brahma Kalasha",
    artist: "Kailash Kher",
    banner: "https://c.saavncdn.com/273/Brahmakalasha-From-Kantara-A-Legend-Chapter-1-Kannada-Kannada-2025-20251009193741-500x500.jpg"
  },
  {
    songSrc:"./songs/Dhun (PenduJatt.Com.Se).mp3",
    name: "Dhun",
    artist: "Jubin Nautiyal",
    banner: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk_7mjstBsZWD2LdGFWzZBaO0WD3wGElPeIw&s"
  },
  {
    songSrc:"./songs/Jale 2.mp3",
    name: "Jale 2",
    artist: "Armaan Malik",
    banner: "./images/jale.jpg"
  },
  {
     songSrc:"./songs/Monica (PenduJatt.Com.Se).mp3",
    name: "Monica",
    artist: "Badshah",
    banner: "https://upload.wikimedia.org/wikipedia/en/thumb/3/3f/Monica_%28Coolie_song%29_cover.jpg/250px-Monica_%28Coolie_song%29_cover.jpg"
  },
  {
     songSrc:"./songs/Pardesiya (PenduJatt.Com.Se).mp3",
    name: "Pardesiya",
    artist: "Shreya Ghoshal",
    banner: "https://c.saavncdn.com/795/Pardesiya-From-Param-Sundari-Hindi-2025-20250729184535-500x500.jpg"
  },
  {
     songSrc:"./songs/Pehle Bhi Main.mp3",
    name: "Pehle Bhi Main",
    artist: "Vishal Mishra",
    banner: "https://i.scdn.co/image/ab67616d0000b273fc5ec0b0ae47f9111fa528a9"
  },
  {
     songSrc:"./songs/Preet Re (PenduJatt.Com.Se).mp3",
    name: "Preet Re",
    artist: "Asees Kaur",
    banner: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQicQkNNSvVM6MvVgFGPkEEaxReXJqryirz-Q&s"
  },
  {
     songSrc:"./songs/Ram Siya Ram.mp3",
    name: "Ram Siya Ram",
    artist: "Sachet Tandon",
    banner: "./images/ram.jpg"
  },
  {
     songSrc:"./songs/They Call Him King - King Theme (PenduJatt.Com.Se).mp3",
    name: "King Theme",
    artist: "Dee MC",
    banner: "https://i.ytimg.com/vi/Z4B68Cmpcg8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBkllI49SMHWUEj1Wz03K6LTkhszg"
  }
];




const songs_list = document.querySelector("#songs-list")
const myBanner =  document.querySelector("#my-banner")
const play = document.querySelector("#icons>.play")


songs.forEach((s, i) => s.originalIndex = i);


function displayAllSongs(songss){
  songs_list.innerHTML = "";
  let clutter = "";
  songss.forEach((song,index)=>{
     clutter+=`<div  class="song" data-index="${song.originalIndex}">
            <img src="${song.banner}" alt="">
            <div id="content-details">
              <span style="font-size: 1.2rem; font-weight: 700;">${song.name}</span>
              <span style="color: #756060;">${song.artist}</span>
            </div>
           </div>`
  })
  songs_list.innerHTML = clutter
}
displayAllSongs(songs)




const audio = new Audio("././songs/Aaya Re Toofan (PenduJatt.Com.Se).mp3");
let selectedSong = 0;


function CurrentSongChala(selectedSong){
   audio.src = songs[selectedSong].songSrc;
   audio.play();
   myBanner.setAttribute("src",songs[selectedSong].banner);
   myBanner.style.animationPlayState = "running";
   
   play.classList.replace("ri-play-large-fill","ri-pause-line")
    play.classList.remove("play");
   play.classList.add("paused");
}





;

songs_list.addEventListener('click',(e)=>{
  if(e.target.closest(".song")){
     const id = e.target.closest(".song").dataset.index; // right one
     selectedSong = Number(id);
     CurrentSongChala(selectedSong);
  }
});









//add event listener on play - paused button
let flag = "paused"

play.addEventListener("click",(e)=>{
   
  if(play.classList.contains("play")){
    
      audio.play();
      myBanner.style.animationPlayState ="running";
      play.classList.replace("ri-play-large-fill","ri-pause-line");
      play.classList.remove("play")
      play.classList.add("paused")
  }
  else{

    audio.pause();
    myBanner.style.animationPlayState = "paused";
    play.classList.replace("ri-pause-line","ri-play-large-fill");
       play.classList.remove("paused")
      play.classList.add("play")
  }
 
})







// add event listener on song after ended

audio.addEventListener("ended",(e)=>{

    myBanner.style.animationPlayState = "paused";
    play.classList.replace("ri-pause-line","ri-play-large-fill")
    play.classList.remove("paused");
     play.classList.add("play");
    if(songs.length-1>selectedSong && pataka===0){
      selectedSong++;
      CurrentSongChala(selectedSong)
    }

    if(pataka===1){
      audio.play()
      myBanner.style.animationPlayState = "running";
      play.classList.replace("ri-play-large-fill","ri-pause-line")
      play.classList.add("paused");
      play.classList.remove("play");
    }
})





// add event listener on forward button
const forward = document.querySelector(".forward");
forward.addEventListener("click",(e)=>{
   
  if(songs.length-1>selectedSong){
    backward.style.pointerEvents = "initial"
    backward.style.opacity = "1"
    selectedSong++;
    CurrentSongChala(selectedSong)
  }
  else{
    forward.style.pointerEvents = "none"
    forward.style.opacity = "0.6"
  }

})



// add event listener on backward button
const backward = document.querySelector(".backward");
backward.addEventListener("click",(e)=>{
   
  if(selectedSong>0){
    forward.style.pointerEvents = "initial"
    forward.style.opacity = "1"
    selectedSong--;
    CurrentSongChala(selectedSong)
  }
  else{
    backward.style.pointerEvents = "none"
    backward.style.opacity = "0.6"
  }

})







// update progress bar while song is playing 

const progressContainer = document.querySelector(".progress-container");
const progressBar = document.querySelector(".progress-bar");

audio.addEventListener("timeupdate", () => {
  const percent = (audio.currentTime / audio.duration) * 100;
  progressBar.style.width = percent + "%";

  
  const current = Math.floor(audio.currentTime);
  const total = Math.floor(audio.duration);

  document.querySelector(".currentTimeText").textContent = formatTime(current);
  if(isNaN(total)){
    document.querySelector(".totalTimeText").textContent = "00.00"
  }
  else{
    document.querySelector(".totalTimeText").textContent = formatTime(total);

  }


});



// time handling 

function formatTime(sec) {
  const min = Math.floor(sec / 60);
  const secLeft = sec % 60;
  return `${min}:${secLeft < 10 ? '0' + secLeft : secLeft}`;
}





//seek functionality add
progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;

  const duration = audio.duration;

  audio.currentTime = (clickX / width) * duration;
});






// loop icon control 

const loop = document.querySelector(".loop")
let pataka = 0
loop.addEventListener("click",(e)=>{
   if(pataka === 0){
    loop.classList.replace("ri-repeat-line","ri-repeat-one-line")
    pataka = 1

   }
   else{
    loop.classList.replace("ri-repeat-one-line","ri-repeat-line")
    pataka = 0
   }
})







//add search functionality

const input_search = document.querySelector("#input-area")

input_search.addEventListener('input',(e)=>{
  const filterArray = songs.filter(song =>
    song.name.toLowerCase().startsWith(input_search.value.toLowerCase())
  );
  displayAllSongs(filterArray)
  if(filterArray.length===0) songs_list.innerHTML = "<h3>No Song is found</h3>"
});
