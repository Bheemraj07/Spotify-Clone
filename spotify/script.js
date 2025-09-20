console.log("Welcome to Spotify");
let songIndex=0;
let audioElement=new Audio('songs/1.mp3');
let masterPlay=document.getElementById('masterPlay');
let myProgressBar=document.getElementById('myProgressBar');
let gif=document.getElementById('gif');
let songs=[
    {songName:'Summertime Sadness',filePath:'songs/1.mp3',coverPath:"covers/1.jpg"},
    {songName:'Perfect',filePath:'songs/2.mp3',coverPath:"covers/2.jpg"},
    {songName:'Meghalu Lekuna',filePath:'songs/3.mp3',coverPath:"covers/3.jpg"},
    {songName:'Summertime Sadness',filePath:'song/1.mp3',coverPath:"covers/1.jpg"},
    {songName:'Summertime Sadness',filePath:'song/1.mp3',coverPath:"covers/1.jpg"},
]
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused||audioElement.currentTime<=0){
        audioElement.play();
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause')
    gif.style.opacity=1;
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
        gif.style.opacity=0;
    }

})
audioElement.addEventListener('timeupdate',()=>{
   //console.log('timeupdate');
   progress=parseInt((audioElement.currentTime/audioElement.duration)*100);
   //console.log(progress);
   myProgressBar.value=progress;
})
myProgressBar.addEventListener('change',()=>
{
    audioElement.currentTime=(myProgressBar.value*audioElement.duration)/100;
})
const makeAllPlays=()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    })

}
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click',(e)=>
    {
        //console.log(e);
        makeAllPlays();
        songIndex=parseInt(e.target.id);
        //console.log(index);
        audioElement.src=`songs/${songIndex}.mp3`;
        audioElement.currentTime=0;
        audioElement.play();
        
        e.target.classList.remove('fa-circle-play');
        e.target.classList.add('fa-circle-pause');
       masterPlay.classList.remove('fa-circle-play');
       masterPlay.classList.add('fa-circle-pause');

    })
})
document.getElementById('next').addEventListener('click',()=>{
    if(songIndex==3)
        songIndex=1;
    else
        songIndex+=1;
    audioElement.src=`songs/${songIndex}.mp3`;
    audioElement.currentTime=0;
    audioElement.play();
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
})
document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex==1)
        songIndex=3;
    else
        songIndex-=1;
    audioElement.src=`songs/${songIndex}.mp3`;
    audioElement.currentTime=0;
    audioElement.play();
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
})