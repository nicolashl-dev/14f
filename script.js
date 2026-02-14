const video = document.getElementById('videoPlayer');
const audio = document.getElementById('audioPlayer');
const audio2 = document.getElementById('audioPlayer2');

let musicStartTime = 21; // Segundo configurado
let currentAudio = audio; // Audio activo actual

// Sincronizar música con el video
video.addEventListener('timeupdate', () => {
    const currentTime = video.currentTime;
    
    // Si el video está después del segundo 21, sincronizar la música
    if (currentTime >= musicStartTime) {
        const audioTime = currentTime - musicStartTime;
        
        // Determinar qué audio debería estar sonando
        if (audioTime < audio.duration) {
            // Debería sonar la primera canción
            if (currentAudio !== audio) {
                audio2.pause();
                currentAudio = audio;
            }
            
            // Si la diferencia es mayor a 0.3 segundos, ajustar
            if (Math.abs(audio.currentTime - audioTime) > 0.3) {
                audio.currentTime = audioTime;
            }
            
            // Si el video está reproduciéndose, la música también
            if (!video.paused && audio.paused) {
                audio.play();
            }
        } else {
            // Debería sonar la segunda canción
            const audio2Time = audioTime - audio.duration;
            
            if (currentAudio !== audio2) {
                audio.pause();
                currentAudio = audio2;
            }
            
            // Si la diferencia es mayor a 0.3 segundos, ajustar
            if (Math.abs(audio2.currentTime - audio2Time) > 0.3) {
                audio2.currentTime = audio2Time;
            }
            
            // Si el video está reproduciéndose, la música también
            if (!video.paused && audio2.paused) {
                audio2.play();
            }
        }
    } else {
        // Si estamos antes del segundo 21, pausar y resetear la música
        if (!audio.paused) {
            audio.pause();
        }
        if (!audio2.paused) {
            audio2.pause();
        }
        audio.currentTime = 0;
        audio2.currentTime = 0;
        currentAudio = audio;
    }
});

// Pausar música cuando se pausa el video
video.addEventListener('pause', () => {
    audio.pause();
    audio2.pause();
});

// Reanudar música cuando se reanuda el video
video.addEventListener('play', () => {
    if (video.currentTime >= musicStartTime) {
        const audioTime = video.currentTime - musicStartTime;
        
        if (audioTime < audio.duration) {
            audio.currentTime = audioTime;
            audio.play();
            currentAudio = audio;
        } else {
            audio2.currentTime = audioTime - audio.duration;
            audio2.play();
            currentAudio = audio2;
        }
    }
});

// Sincronizar cuando se adelanta o retrocede el video
video.addEventListener('seeked', () => {
    if (video.currentTime >= musicStartTime) {
        const audioTime = video.currentTime - musicStartTime;
        
        if (audioTime < audio.duration) {
            audio.currentTime = audioTime;
            audio2.pause();
            audio2.currentTime = 0;
            currentAudio = audio;
            if (!video.paused) {
                audio.play();
            }
        } else {
            audio2.currentTime = audioTime - audio.duration;
            audio.pause();
            audio.currentTime = 0;
            currentAudio = audio2;
            if (!video.paused) {
                audio2.play();
            }
        }
    } else {
        audio.pause();
        audio.currentTime = 0;
        audio2.pause();
        audio2.currentTime = 0;
        currentAudio = audio;
    }
});

// Cuando termina la primera canción, empezar la segunda
audio.addEventListener('ended', () => {
    if (video.currentTime >= musicStartTime && !video.paused) {
        currentAudio = audio2;
        audio2.currentTime = 0;
        audio2.play();
    }
});

// Resetear cuando el video termina
video.addEventListener('ended', () => {
    audio.pause();
    audio.currentTime = 0;
    audio2.pause();
    audio2.currentTime = 0;
    currentAudio = audio;
});
