let currentFolder
let currentSong = new Audio()
let nextSong;
let key = 0;
let songPlay
function changePlayOfSongs(track) {
    Array.from(document.getElementsByClassName("song")).forEach((e) => {
        if (e.querySelector(".songNames").innerHTML.trim() == decodeURI(track)) {
            songPlay = e.querySelector(".song-play")
            songPlay.src = "svg/playPause.svg"
            // console.log(e.querySelector(".songNames"))
        }
        else {
            songPlay = e.querySelector(".song-play")
            songPlay.src = "svg/play.svg"
        }

    })
}

const GetSongs = async (folder) => {
    currentFolder = folder
    let a = await fetch(`http://127.0.0.1:5500/Web%20Developement/spotify%20clone/songs/${currentFolder}/`);
    let response = await a.text();
    // console.log(response);
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    // let songs = div.getElementsByTagNameNS("http://www.w3.org/1999/xhtml","a");
    let songs = []
    for (let index = 0; index < as.length; index++) {
        let element = as[index]
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split(`/${currentFolder}/`)[1])
        }

    }


    // --------------------


    let mySongs = document.getElementById("Mysongs");
    playMusic(songs[0], true)
    mySongs.innerHTML = ""
    for (const song of songs) {

        let songName = song.replaceAll("%20", " ").replaceAll("/", "").replaceAll("%26", "")
        mySongs.insertAdjacentHTML("beforeend", `<div class="song border bg-grey2" >
        <img class="music-bar" src="svg/music-bars.svg" alt="">
        <div class="songNames">
            ${songName}
        </div>
    
        <img  class="song-play" src="svg/play.svg" alt="play">
    
        </div>`);

    }

    Array.from(document.getElementsByClassName("song")).forEach((e, i) => {

        e.addEventListener("click", element => {
            playMusic(e.querySelector(".songNames").innerHTML.trim());

        })
    })

    return songs;
}


function secondsToMinutesAndSeconds(seconds) {
    // Ensure input is a non-negative number
    if (typeof seconds != 'number' || seconds < 0 || isNaN(seconds)) {
        return "00:00"
    }

    // Calculate minutes and remaining seconds
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    // Format the result as "mm:ss"
    const formattedTime = `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;

    return formattedTime;
}




function playMusic(track, pause = false) {


    currentSong.src = `songs/${currentFolder}/` + track;

    if (!pause) {

        currentSong.play()
        playButton.src = "svg/pause.svg"
        changePlayOfSongs(track)

    }

    songInfo.innerHTML = decodeURI(track)
    songDuration.innerHTML = "00:00 / 00:00"


}

async function displayAlbums() {
    let a = await fetch(`http://127.0.0.1:5500/Web%20Developement/spotify%20clone/songs/`);
    let response = await a.text();
    // console.log(response);
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");

    let array = Array.from(as)
    for (i = 0; i < array.length; i++) {
        let element = array[i];
        if (element.href.includes("/songs/")) {

            let album = (element.href.split("/songs/")[1])
            // Get metadata of the albums
            let a = await fetch(`http://127.0.0.1:5500/Web%20Developement/spotify%20clone/songs/${album}/info.json`);
            let response = await a.json();
            console.log(response);
            console.log(album);
            document.querySelector(".playlists").insertAdjacentHTML("beforeend", `<div data-folder="${album}" class="playlist flex  column">

            <img class="play" src="svg/play.svg" alt="play">
            <img src="songs/${album}/cover.png" alt="cover">
            <h3>${response.title}</h4>
                <p class="text-small font-grey">${response.description}</p>
        </div>`)

        }
    }






}



async function main() {
    let songs = await GetSongs("ncs")


    await displayAlbums()
    Array.from(document.getElementsByClassName("playlist")).forEach((e) => {
        console.log(e)
        e.addEventListener("click", async (ele) => {
            // console.log(ele.currentTarget.dataset.folder);
            songs = await GetSongs(`${ele.currentTarget.dataset.folder}`)
            playButton.src = "svg/play-button.svg"

        })

    })



















    playButton.addEventListener("click", (e) => {


        if (currentSong.paused) {
            currentSong.play();
            playButton.src = "svg/pause.svg"
            changePlayOfSongs(currentSong.src.split("/").slice(-1)[0]);


        }
        else {
            currentSong.pause()
            playButton.src = "svg/play-button.svg"
            let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
            document.getElementsByClassName("song-play")[index].src = "svg/play.svg"


        }

    })



    next.addEventListener("click", (e) => {
        // currentSong.pause()
        console.log("Next clicked")
        next.src = "svg/nextFill.svg"
        setTimeout(() => {
            next.src = "svg/next.svg"
        }, 100)

        console.log(songs[0]);
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        if ((index + 1) < songs.length) {

            playMusic(songs[index + 1])
        }
        else {
            playMusic(songs[0])
        }


    })


    previous.addEventListener("click", (e) => {
        previous.src = "svg/previousFill.svg"
        setTimeout(() => {
            previous.src = "svg/previous.svg"
        }, 100)

        console.log("Previous clicked")
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        if ((index - 1) >= 0) {
            playMusic(songs[index - 1])
        }
        else {
            playMusic(songs[songs.length - 1])

        }


    })

    // ------------------------------
    document.addEventListener("keypress", (event) => {
        if (event.keyCode === 32 || event.key === 'Space' || event.key === 's') {
            if (currentSong.paused) {
                currentSong.play();
                playButton.src = "svg/pause.svg"
                changePlayOfSongs(currentSong.src.split("/").slice(-1)[0]);


            }
            else {
                currentSong.pause()
                playButton.src = "svg/play-button.svg"
                let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
                document.getElementsByClassName("song-play")[index].src = "svg/play.svg"


            }
        }
        console.log(event.key);
        if (event.keyCode === 97 || event.key === 'a') {
            console.log("Previous clicked")
            previous.src = "svg/previousFill.svg"
            setTimeout(() => {
                previous.src = "svg/previous.svg"
            }, 100)
            let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
            if ((index - 1) >= 0) {
                playMusic(songs[index - 1])
            }
            else {
                playMusic(songs[songs.length - 1])

            }
        }

        if (event.key === 'd') {
            console.log("Next clicked")

            next.src = "svg/nextFill.svg"
            setTimeout(() => {
                next.src = "svg/next.svg"
            }, 100)
            console.log(songs[0]);
            let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
            if ((index + 1) < songs.length) {

                playMusic(songs[index + 1])
            }
            else {
                playMusic(songs[0])
            }

        }


    })
    // ------------------------------


    currentSong.addEventListener("timeupdate", () => {
        currentSong.preload;
        // console.log(currentSong.currentTime, currentSong.duration)
        songDuration.innerHTML = `${secondsToMinutesAndSeconds(currentSong.currentTime)} / ${secondsToMinutesAndSeconds(currentSong.duration)}`

        circle.style.left = currentSong.currentTime / currentSong.duration * 100 + "%"
        if (currentSong.ended) {
            playButton.src = "svg/play-button.svg"
            songPlay[key].src = "svg/play.svg"
            key++
            playMusic(document.getElementsByClassName("song")[key].querySelector(".songNames").innerHTML.trim())
            songPlay[key].src = "svg/playPause.svg"
        }

    })

    seekBar.addEventListener("click", (e) => {

        let place = ((e.offsetX / e.target.getBoundingClientRect().width) * 100);
        circle.style.left = place + "%"
        currentSong.currentTime = (place * currentSong.duration) / 100
    })
    seekBar.addEventListener("mouseover", () => {
        circle.style.border = "1px solid black"
        seekBar.style.border = "1px solid white"
    })
    seekBar.addEventListener("mouseout", () => {
        circle.style.borderStyle = "none"
        seekBar.style.borderStyle = "none"
    })


    // ------------------------------------------------------

    hamburger.addEventListener("click", () => {
        leftSection.style.left = 0 + "vw"
    })
    cross.addEventListener("click", () => {
        leftSection.style.left = -200 + "vw"
    })





    volumeButton.addEventListener("mousemove", (e) => {
        // volumeBar.style.opacity = 100
        if (document.getElementsByClassName("volume-bar").length < 1) {
            volumeButton.insertAdjacentHTML("afterend", `<input id="volumeBar" class="volume-bar pointer " type="range" name="">`)

            volumeBar.value = currentSong.volume * 100



        }
    })

    volumeButton.addEventListener("mouseout", () => {

        // volumeBox.querySelector(".VolValue").innerHTML=`<div>${currentSong.volume*100}</div>`
        volumeBar.addEventListener("change", (e) => {
            currentSong.volume = e.target.value / 100
            volumeButton.src = "svg/volume.svg"
            // volumeBox.querySelector(".VolValue").innerHTML=`<div>${currentSong.volume*100}</div>`

        })
        volumeBar.addEventListener("mouseout", (e) => {
            volumeBar.remove()
            // volumeBox.querySelector(".VolValue").innerHTML=""
        })

    })

    volumeButton.addEventListener("click", (e) => {
        if (currentSong.volume == 0) {
            currentSong.volume = 0.5;
            e.target.src = "svg/volume.svg"
            volumeBar.remove()

        }
        else {
            currentSong.volume = 0;
            e.target.src = "svg/mute.svg"
            volumeBar.remove()
        }
    })

}

main()


















