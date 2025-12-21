
let songIndex=0;
let audioElement = new Audio("songs/1.mp3");
let masterPlay =document.getElementById("masterplay");
let myProgressBar=document.getElementById("myProgressBar");
let gif=document.getElementById('gif');
let songsName =document.getElementById('songName');
let songItem= Array.from(document.getElementsByClassName('songItem'));
let volumeSlider =document.getElementById('volume')
let songs=[
  {songName: "salam-e-ishq ", filePath:"songs/1.mp3" ,coverPath:"covers/1.jpg"},
  {songName: "Tum E ho ", filePath:"songs/2.mp3" ,coverPath:"covers/2.jpg"},
  {songName: "meri teri  ", filePath:"songs/3.mp3" ,coverPath:"covers/3.jpg"},
  {songName: "dil dil ", filePath:"songs/4.mp3" ,coverPath:"covers/4.jpg"},
  {songName: "Rba va ", filePath:"songs/5.mp3" ,coverPath:"covers/5.jpg"},
  {songName: "jan ho tum ", filePath:"songs/6.mp3" ,coverPath:"covers/6.jpg"},
  {songName: "salam-e-ishq ", filePath:"songs/7.mp3" ,coverPath:"covers/7.jpg"},
  {songName: "durd dil ma ho ", filePath:"songs/8.mp3" ,coverPath:"covers/8.jpg"},
  {songName: "salam-e-ishq ", filePath:"songs/9.mp3" ,coverPath:"covers/9.jpg"},
  {songName: "salam-e-ishq ", filePath:"songs/9.mp3" ,coverPath:"covers/9.jpg"},
  {songName: "salam-e-ishq ", filePath:"songs/9.mp3" ,coverPath:"covers/9.jpg"},
  {songName: "salam-e-ishq ", filePath:"songs/9.mp3" ,coverPath:"covers/9.jpg"},
];
songItem.forEach((element,i)=>{
element.getElementsByTagName('img')[0].src = songs[i].coverPath;
element.getElementsByClassName('songName')[0].innerText = songs[i].songName;
});

volumeSlider.addEventListener("input", (e) => {
  audioElement.volume = e.target.value;
});


//searchbar code
//searchbar code
const search = () => { // No parameters needed for this filtering logic
  const searchBox = document.getElementById('searchBar').value.toUpperCase();
  const product = document.querySelectorAll('.songItem'); // Select all song items

  product.forEach(item => { // Iterate over each song item
    const songNameElement = item.querySelector('.songName'); // Find the song name element within the current item
    if (songNameElement) {
      const songName = songNameElement.innerText.toUpperCase(); // Get its text content
      if (songName.indexOf(searchBox) > -1) { // Corrected: indexOf
        item.style.display = ""; // Show the item
      } else {
        item.style.display = "none"; // Hide the item
      }
    }
  });
};

// You should attach this function to your search input's 'input' or 'keyup' event
// Example if your HTMLInputElement has id="searchBar":
// document.getElementById('searchBar').addEventListener('keyup', search);
// If it's already in index.html as onkeyup, ensure it's called like: onkeyup="search()"

//handle play/pause click
masterPlay.addEventListener('click',()=>{
  if(audioElement.paused||audioElement.currentTime<=0){
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
    gif.style.opacity=1;
  }
  else{
    audioElement.pause();
    masterPlay.classList.remove('fa-pause-circle');
    masterPlay.classList.add('fa-play-circle');
    gif.style.opacity=0;
  }
});
//Listen to events to update the range value...
audioElement.addEventListener('timeupdate',()=>{
 progress=parseInt((audioElement.currentTime/audioElement.duration )*100);
 myProgressBar.value= progress;
});

// change seekbar
myProgressBar.addEventListener('change',()=>{
  audioElement.currentTime= (myProgressBar.value*audioElement.duration)/100
});

//make all play function
let makeAllPlay =()=>{
  Array.from(document.getElementsByClassName('songItemplay')).forEach((element)=>{
   element.classList.remove('fa-pause-circle');
   element.classList.add('fa-play-circle');
  })
};
 
/* let makeAllPause =()=>{
  Array.from(document.getElementsByClassName('songItemplay')).addEventListener('click',()=>{
     audioElement.pause();
     element.classList.remove('fa-pause-circle');
     element.classList.add('fa-play-circle');
    
  })
};
*/



Array.from(document.getElementsByClassName('songItemplay')).forEach(
  
  (element)=>{
    
  element.addEventListener('click',(e)=>{
  makeAllPlay();
  index = parseInt(e.target.id);
 e.target.classList.remove('fa-play-circle');
 e.target.classList.add('fa-pause-circle');
 gif.style.opacity=1;
 
 playPreviousNextSong();
})
});
 
//Function for play previous and next song.
function playPreviousNextSong(){
audioElement.src =`songs/${index+1}.mp3`;
audioElement.currentTime=0
songsName.innerText=songs[index].songName;
audioElement.play();
masterPlay.classList.remove('fa-play-circle');
masterPlay.classList.add('fa-pause-circle');
};
// for Play Next song .
document.getElementById('next').addEventListener('click',()=>{
  if(index >= 7){
    index = 0;
  }else{
  index += 1;
 }
  playPreviousNextSong();
});

//code for Previous song play
document.getElementById('previous').addEventListener('click',()=>{
  if(index <= 0){
    index = 0;
  }else{
  index -= 1;
 }
 playPreviousNextSong();
});


/*
fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
.then(response => response.json())
.then(
  data => console.log(data.id)
)
.catch( error => console.error(error)
);

fetchData();

async function fetchData() {
  try{
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/typhlosion")
    if(!response.ok){
      throw new Error('could not fetch resource.')
      
    }
    const data = await response.json();
    console.log(data);
  }
  catch(error){
  console.error(error);
  }
  
};*/
