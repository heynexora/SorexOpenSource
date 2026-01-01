const firebaseConfig = {
    apiKey: "nexoraservices.098.890",
    authDomain: "sorexapp-dc7c9.firebaseapp.com",
    databaseURL: "https://sorexapp-dc7c9-default-rtdb.firebaseio.com",
    projectId: "sorexapp-dc7c9",
    storageBucket: "sorexapp-dc7c9.firebasestorage.app",
    messagingSenderId: "215415522948",
    appId: "1:215415522948:web:a7e7f3ce5f13e5ef8024d1",
    measurementId: "G-CR0L1R8E5Y"
};

const LOGO_URL = "https://i.ibb.co/GfG3bg4D/Background-Eraser-20251204-190859969.png";

const SONGS = [
    {
        title: "El Año Entero",
        artist: "Dani Venz",
        audio: "https://files.catbox.moe/bwlvhk.mp3?direct",
        cover: "https://i.ibb.co/NnrCFRLj/Screenshot-2025-07-26-21-50-56-120-com-google-android-googlequicksearchbox-edit.jpg",
        id: "1"
    },
    {
        title: "Carrusel",
        artist: "Alev",
        audio: "https://files.catbox.moe/f98jez.m4a?direct",
        cover: "https://i.ibb.co/mZDmstj/Picsart-25-08-29-10-58-59-716.png",
        id: "2"
    },
    {
        title: "De Qué Sirve",
        artist: "Dani Venz",
        audio: "https://media.vocaroo.com/mp3/1a51zziro3cb",
        cover: "https://i.ibb.co/Gfn5GKg3/Screenshot-2025-07-24-18-55-10-029-com-spotify-music-edit.jpg",
        id: "3"
    },
    {
        title: "COMERTE 🅴",
        artist: "BigFeer",
        audio: "https://media.vocaroo.com/mp3/1nKiJtJ8HBTn",
        cover: "https://i.ibb.co/v68zp7mf/Screenshot-2025-07-26-21-54-10-962-com-google-android-youtube-edit.jpg",
        id: "4"
    },
    {
        title: "PANTIS 🅴",
        artist: "BigFeer",
        audio: "https://media.vocaroo.com/mp3/11Xf1ThrfsUM",
        cover: "https://i.ibb.co/zDtxKfY/Screenshot-2025-07-26-21-55-31-237-com-spotify-music-edit.jpg",
        id: "5"
    },
    {
        title: "Si La Vez",
        artist: "Iago",
        audio: "https://media.vocaroo.com/mp3/1iCK9NAQN9oy",
        cover: "https://i.ibb.co/rgvf62m/IMG-20250604-WA0164-1.jpg",
        id: "6"
    },
    {
        title: "SEPHORA",
        artist: "Jack",
        audio: "https://files.catbox.moe/xslgh0.mp3?direct",
        cover: "https://i.ibb.co/5QQ5NtF/SEPHORA-Jack-Bobii.jpg",
        id: "7"
    },
    {
        title: "FRIO EN MIAMI",
        artist: "Jack",
        audio: "https://files.catbox.moe/ca10su.mp3?direct",
        cover: "https://i.ibb.co/DHfM2pjN/Frio-En-Miami-Jack.jpg",
        id: "8"
    },
    {
        title: "DE QUE ME SIRVE?",
        artist: "GZ",
        audio: "https://files.catbox.moe/swl7vm.mp3?direct",
        cover: "https://cdn-images.dzcdn.net/images/cover/903d29bcb00e776d91a9135cc426a48c/0x1900-000000-80-0-0.jpg",
        id: "9"
    },
    {  
        title: "Noches De Insomnio",
        artist: "BigFeer",
        audio: "https://files.catbox.moe/rrmqk9.mp3?direct",
        cover: "https://i.ibb.co/B5zdp8d0/NDI-Big-Feer.jpg",
        id: "10"
    },
    {  
        title: "PUESTO PA' VERNOS",
        artist: "Alev",
        audio: "https://files.catbox.moe/aulpjz.mp3?direct",
        cover: "https://i.ibb.co/PZNsXr6r/Captura-de-pantalla-2025-12-31-172305.png",
        id: "11"
    }
];

let currentSongIndex = 0;
let isPlaying = false;
let currentAudio = null;
let currentUser = null;
let favorites = [];
let recentSongs = [];
let playlists = [];
let currentView = 'home';


const saveToLocalStorage = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};

const loadFromLocalStorage = (key, defaultValue = []) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
};

const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

const fadeIn = (element, duration = 300) => {
    element.style.opacity = '0';
    element.style.transition = `opacity ${duration}ms ease`;
    requestAnimationFrame(() => {
        element.style.opacity = '1';
    });
};

const slideIn = (element, direction = 'up', duration = 300) => {
    const directions = {
        up: 'translateY(20px)',
        down: 'translateY(-20px)',
        left: 'translateX(20px)',
        right: 'translateX(-20px)'
    };
    
    element.style.transform = directions[direction];
    element.style.opacity = '0';
    element.style.transition = `all ${duration}ms ease`;
    
    requestAnimationFrame(() => {
        element.style.transform = 'translate(0, 0)';
        element.style.opacity = '1';
    });
};

const injectStyles = () => {
    const style = document.createElement('style');
    style.textContent = `
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
        }

        body {
            background: linear-gradient(135deg, #121212 0%, #1a1a1a 100%);
            color: #ffffff;
            min-height: 100vh;
            overflow-x: hidden;
        }

        /* Glassmorphism base */
        .glass {
            background: rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
        }

        /* Layout principal */
        .app-container {
            display: flex;
            height: 100vh;
            padding-bottom: 90px;
        }

        /* Sidebar */
        .sidebar {
            width: 240px;
            padding: 24px 12px;
            display: flex;
            flex-direction: column;
            gap: 8px;
            flex-shrink: 0;
        }

        .logo-container {
            padding: 0 12px 24px;
            margin-bottom: 8px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .logo {
            height: 40px;
            filter: invert(1) brightness(2);
        }

        .nav-item {
            display: flex;
            align-items: center;
            gap: 16px;
            padding: 12px;
            border-radius: 8px;
            color: #b3b3b3;
            text-decoration: none;
            transition: all 0.3s ease;
            cursor: pointer;
        }

        .nav-item:hover {
            background: rgba(255, 255, 255, 0.1);
            color: #ffffff;
        }

        .nav-item.active {
            background: rgba(255, 255, 255, 0.15);
            color: #ffffff;
        }

        .nav-icon {
            font-size: 24px;
        }

        /* Header */
        .header {
            position: fixed;
            top: 0;
            left: 240px;
            right: 0;
            height: 64px;
            padding: 0 32px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            z-index: 100;
        }

        .search-bar {
            flex: 1;
            max-width: 400px;
        }

        .search-input {
            width: 100%;
            padding: 12px 20px;
            border-radius: 20px;
            border: none;
            background: rgba(255, 255, 255, 0.1);
            color: white;
            font-size: 14px;
            outline: none;
        }

        .search-input::placeholder {
            color: rgba(255, 255, 255, 0.5);
        }

        .user-section {
            display: flex;
            align-items: center;
            gap: 16px;
        }

        .user-info {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 8px 16px;
            border-radius: 20px;
            background: rgba(0, 0, 0, 0.4);
            cursor: pointer;
        }

        .user-avatar {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            object-fit: cover;
        }

        .login-btn {
            padding: 10px 24px;
            border-radius: 20px;
            background: #1db954;
            color: white;
            border: none;
            font-weight: bold;
            cursor: pointer;
            transition: transform 0.2s ease;
        }

        .login-btn:hover {
            transform: scale(1.05);
        }

        /* Contenido principal */
        .main-content {
            flex: 1;
            margin-left: 240px;
            margin-top: 64px;
            padding: 32px;
            overflow-y: auto;
        }

        .section-title {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 24px;
        }

        /* Grid de canciones */
        .songs-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 24px;
            margin-bottom: 40px;
        }

        .song-card {
            padding: 16px;
            border-radius: 8px;
            transition: all 0.3s ease;
            cursor: pointer;
            position: relative;
        }

        .song-card:hover {
            background: rgba(255, 255, 255, 0.1);
            transform: translateY(-4px);
        }

        .song-cover {
            width: 100%;
            aspect-ratio: 1;
            border-radius: 8px;
            object-fit: cover;
            margin-bottom: 12px;
        }

        .song-title {
            font-size: 16px;
            font-weight: 600;
            margin-bottom: 4px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .song-artist {
            font-size: 14px;
            color: #b3b3b3;
        }

        .song-actions {
            position: absolute;
            top: 16px;
            right: 16px;
            display: flex;
            gap: 8px;
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        .song-card:hover .song-actions {
            opacity: 1;
        }

        .action-btn {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background: rgba(0, 0, 0, 0.7);
            border: none;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .action-btn:hover {
            background: rgba(0, 0, 0, 0.9);
            transform: scale(1.1);
        }

        .favorite-btn.active {
            color: #ff4081;
        }

        /* Player principal */
        .player {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            height: 90px;
            padding: 0 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            z-index: 1000;
        }

        .player-info {
            display: flex;
            align-items: center;
            gap: 16px;
            width: 300px;
        }

        .player-cover {
            width: 56px;
            height: 56px;
            border-radius: 8px;
            object-fit: cover;
        }

        .player-text {
            display: flex;
            flex-direction: column;
            gap: 4px;
        }

        .player-title {
            font-size: 14px;
            font-weight: 600;
        }

        .player-artist {
            font-size: 12px;
            color: #b3b3b3;
        }

        .player-controls {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            flex: 1;
            max-width: 722px;
        }

        .control-buttons {
            display: flex;
            align-items: center;
            gap: 24px;
        }

        .control-btn {
            background: transparent;
            border: none;
            color: white;
            font-size: 20px;
            cursor: pointer;
            transition: transform 0.2s ease;
        }

        .control-btn:hover {
            transform: scale(1.1);
        }

        .play-btn {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: white;
            color: black;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 16px;
        }

        .progress-container {
            width: 100%;
            display: flex;
            align-items: center;
            gap: 16px;
        }

        .time {
            font-size: 12px;
            color: #b3b3b3;
            min-width: 40px;
        }

        .progress-bar {
            flex: 1;
            height: 4px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 2px;
            cursor: pointer;
            position: relative;
        }

        .progress {
            position: absolute;
            height: 100%;
            background: #1db954;
            border-radius: 2px;
            width: 0%;
        }

        .player-extra {
            width: 300px;
            display: flex;
            justify-content: flex-end;
        }

        /* Mini player */
        .mini-player {
            position: fixed;
            bottom: 100px;
            right: 20px;
            width: 300px;
            padding: 12px;
            border-radius: 12px;
            display: none;
            animation: slideInUp 0.3s ease;
        }

        .mini-player.active {
            display: block;
        }

        @keyframes slideInUp {
            from {
                transform: translateY(20px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }

        /* Playlists */
        .playlists-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 24px;
            margin-bottom: 40px;
        }

        .playlist-card {
            padding: 20px;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .playlist-card:hover {
            background: rgba(255, 255, 255, 0.1);
        }

        .playlist-icon {
            font-size: 48px;
            margin-bottom: 12px;
        }

        .create-playlist-btn {
            padding: 16px;
            border: 2px dashed rgba(255, 255, 255, 0.3);
            border-radius: 8px;
            background: transparent;
            color: white;
            font-size: 16px;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .create-playlist-btn:hover {
            border-color: #1db954;
            background: rgba(29, 185, 84, 0.1);
        }

        .modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }

        .modal.active {
            opacity: 1;
            visibility: visible;
        }

        .modal-content {
            padding: 32px;
            border-radius: 16px;
            min-width: 400px;
            transform: translateY(20px);
            transition: transform 0.3s ease;
        }

        .modal.active .modal-content {
            transform: translateY(0);
        }

        .modal-title {
            font-size: 24px;
            margin-bottom: 20px;
        }

        .modal-input {
            width: 100%;
            padding: 12px;
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.2);
            background: rgba(255, 255, 255, 0.1);
            color: white;
            margin-bottom: 20px;
            font-size: 16px;
        }

        .modal-buttons {
            display: flex;
            gap: 12px;
            justify-content: flex-end;
        }

        .modal-btn {
            padding: 10px 20px;
            border-radius: 20px;
            border: none;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .btn-primary {
            background: #1db954;
            color: white;
        }

        .btn-secondary {
            background: rgba(255, 255, 255, 0.1);
            color: white;
        }

        /* Responsive */
        @media (max-width: 1024px) {
            .sidebar {
                width: 200px;
            }
            .main-content {
                margin-left: 200px;
            }
            .header {
                left: 200px;
            }
        }

        @media (max-width: 768px) {
            .sidebar {
                display: none;
            }
            .main-content {
                margin-left: 0;
            }
            .header {
                left: 0;
            }
            .songs-grid {
                grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            }
            .player-info, .player-extra {
                width: 200px;
            }
        }

        @media (max-width: 480px) {
            .main-content {
                padding: 16px;
            }
            .header {
                padding: 0 16px;
            }
            .songs-grid {
                grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
                gap: 12px;
            }
            .player {
                padding: 0 10px;
            }
        }
    `;
    document.head.appendChild(style);
};


const initPlayer = () => {
    const audio = new Audio();
    currentAudio = audio;
    
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', playNextSong);
    
    return audio;
};

const playSong = (songIndex) => {
    const song = SONGS[songIndex];
    
    if (!currentAudio) {
        initPlayer();
    }
    
    if (currentAudio.src !== song.audio) {
        currentAudio.src = song.audio;
    }
    
    currentAudio.play().then(() => {
        isPlaying = true;
        updatePlayerUI(songIndex);
        updatePlayButton();
        addToRecent(song);
        updateMiniPlayer();
    }).catch(error => {
        console.error('Error al reproducir:', error);
    });
    
    currentSongIndex = songIndex;
};

const togglePlayPause = () => {
    if (!currentAudio || !currentAudio.src) {
        playSong(0);
        return;
    }
    
    if (isPlaying) {
        currentAudio.pause();
    } else {
        currentAudio.play();
    }
    
    isPlaying = !isPlaying;
    updatePlayButton();
};

const playNextSong = () => {
    const nextIndex = (currentSongIndex + 1) % SONGS.length;
    playSong(nextIndex);
};

const playPrevSong = () => {
    const prevIndex = (currentSongIndex - 1 + SONGS.length) % SONGS.length;
    playSong(prevIndex);
};

const updateProgress = () => {
    if (!currentAudio) return;
    
    const progress = document.querySelector('.progress');
    const currentTime = document.querySelector('.current-time');
    const duration = document.querySelector('.duration');
    
    if (progress && currentTime && duration) {
        const percent = (currentAudio.currentTime / currentAudio.duration) * 100;
        progress.style.width = `${percent}%`;
        currentTime.textContent = formatTime(currentAudio.currentTime);
        
        if (!isNaN(currentAudio.duration)) {
            duration.textContent = formatTime(currentAudio.duration);
        }
    }
};

const seekSong = (e) => {
    if (!currentAudio) return;
    
    const progressBar = e.currentTarget;
    const clickPosition = e.offsetX;
    const progressBarWidth = progressBar.clientWidth;
    const percentage = (clickPosition / progressBarWidth);
    
    currentAudio.currentTime = percentage * currentAudio.duration;
};

const updatePlayerUI = (songIndex) => {
    const song = SONGS[songIndex];
    const playerCover = document.querySelector('.player-cover');
    const playerTitle = document.querySelector('.player-title');
    const playerArtist = document.querySelector('.player-artist');
    
    if (playerCover) playerCover.src = song.cover;
    if (playerTitle) playerTitle.textContent = song.title;
    if (playerArtist) playerArtist.textContent = song.artist;
};

const updatePlayButton = () => {
    const playBtn = document.querySelector('.play-btn');
    if (playBtn) {
        playBtn.innerHTML = isPlaying ? 
            '<i class="fas fa-pause"></i>' : 
            '<i class="fas fa-play"></i>';
    }
};

const addToRecent = (song) => {
    // Evitar duplicados
    recentSongs = recentSongs.filter(s => s.id !== song.id);
    
    // Agregar al inicio
    recentSongs.unshift(song);
    
    // Mantener solo las últimas 5
    if (recentSongs.length > 5) {
        recentSongs = recentSongs.slice(0, 5);
    }
    
    saveToLocalStorage('recentSongs', recentSongs);
    
    if (currentView === 'recent') {
        renderSongs(recentSongs, 'recent');
    }
};

const updateMiniPlayer = () => {
    const miniPlayer = document.querySelector('.mini-player');
    if (window.scrollY > 100) {
        miniPlayer.classList.add('active');
    } else {
        miniPlayer.classList.remove('active');
    }
};


const toggleFavorite = (songId) => {
    const index = favorites.findIndex(fav => fav.id === songId);
    
    if (index === -1) {
        const song = SONGS.find(s => s.id === songId);
        if (song) {
            favorites.push(song);
        }
    } else {
        favorites.splice(index, 1);
    }
    
    saveToLocalStorage('favorites', favorites);
    renderSongs(SONGS, currentView);
    
    if (currentView === 'favorites') {
        renderSongs(favorites, 'favorites');
    }
};

const isFavorite = (songId) => {
    return favorites.some(fav => fav.id === songId);
};

const createPlaylist = (name) => {
    const newPlaylist = {
        id: Date.now().toString(),
        name,
        songs: []
    };
    
    playlists.push(newPlaylist);
    saveToLocalStorage('playlists', playlists);
    renderPlaylists();
    
    return newPlaylist;
};

const addToPlaylist = (playlistId, songId) => {
    const playlist = playlists.find(p => p.id === playlistId);
    const song = SONGS.find(s => s.id === songId);
    
    if (playlist && song && !playlist.songs.some(s => s.id === songId)) {
        playlist.songs.push(song);
        saveToLocalStorage('playlists', playlists);
        
        if (currentView === 'playlist-' + playlistId) {
            renderSongs(playlist.songs, 'playlist-' + playlistId);
        }
        
        return true;
    }
    
    return false;
};

const removeFromPlaylist = (playlistId, songId) => {
    const playlist = playlists.find(p => p.id === playlistId);
    
    if (playlist) {
        const index = playlist.songs.findIndex(s => s.id === songId);
        if (index !== -1) {
            playlist.songs.splice(index, 1);
            saveToLocalStorage('playlists', playlists);
            
            if (currentView === 'playlist-' + playlistId) {
                renderSongs(playlist.songs, 'playlist-' + playlistId);
            }
            
            return true;
        }
    }
    
    return false;
};

const showPlaylistModal = () => {
    const modal = document.createElement('div');
    modal.className = 'modal glass';
    modal.innerHTML = `
        <div class="modal-content glass">
            <h2 class="modal-title">Crear nueva playlist</h2>
            <input type="text" class="modal-input" placeholder="Nombre de la playlist" id="playlistName">
            <div class="modal-buttons">
                <button class="modal-btn btn-secondary" onclick="closeModal()">Cancelar</button>
                <button class="modal-btn btn-primary" onclick="submitPlaylist()">Crear</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.classList.add('active');
        document.getElementById('playlistName').focus();
    }, 10);
};

const closeModal = () => {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
};

const submitPlaylist = () => {
    const nameInput = document.getElementById('playlistName');
    const name = nameInput.value.trim();
    
    if (name) {
        createPlaylist(name);
        closeModal();
    }
};

const showAddToPlaylistModal = (songId) => {
    const modal = document.createElement('div');
    modal.className = 'modal glass';
    
    let optionsHTML = '';
    playlists.forEach(playlist => {
        const hasSong = playlist.songs.some(s => s.id === songId);
        optionsHTML += `
            <div class="playlist-option" onclick="selectPlaylistForSong('${playlist.id}', '${songId}')" 
                 style="padding: 12px; border-radius: 8px; cursor: pointer; margin-bottom: 8px; transition: background 0.3s ease;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <span>${playlist.name}</span>
                    <span>${hasSong ? '✓' : '+'}</span>
                </div>
                <div style="font-size: 12px; color: #b3b3b3;">${playlist.songs.length} canciones</div>
            </div>
        `;
    });
    
    modal.innerHTML = `
        <div class="modal-content glass" style="max-width: 400px;">
            <h2 class="modal-title">Añadir a playlist</h2>
            <div style="max-height: 300px; overflow-y: auto; margin-bottom: 20px;">
                ${optionsHTML || '<p style="text-align: center; color: #b3b3b3;">No hay playlists creadas</p>'}
            </div>
            <div class="modal-buttons">
                <button class="modal-btn btn-secondary" onclick="closeModal()">Cancelar</button>
                <button class="modal-btn btn-primary" onclick="createAndAddToPlaylist('${songId}')">Nueva playlist</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
};

const selectPlaylistForSong = (playlistId, songId) => {
    const playlist = playlists.find(p => p.id === playlistId);
    const hasSong = playlist.songs.some(s => s.id === songId);
    
    if (hasSong) {
        removeFromPlaylist(playlistId, songId);
    } else {
        addToPlaylist(playlistId, songId);
    }
    
    closeModal();
    showAddToPlaylistModal(songId); // Reabrir modal actualizado
};

const createAndAddToPlaylist = (songId) => {
    closeModal();
    
    const modal = document.createElement('div');
    modal.className = 'modal glass';
    modal.innerHTML = `
        <div class="modal-content glass">
            <h2 class="modal-title">Crear y añadir a playlist</h2>
            <input type="text" class="modal-input" placeholder="Nombre de la playlist" id="newPlaylistName">
            <div class="modal-buttons">
                <button class="modal-btn btn-secondary" onclick="closeModal()">Cancelar</button>
                <button class="modal-btn btn-primary" onclick="createAndAdd('${songId}')">Crear y añadir</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.classList.add('active');
        document.getElementById('newPlaylistName').focus();
    }, 10);
};

const createAndAdd = (songId) => {
    const nameInput = document.getElementById('newPlaylistName');
    const name = nameInput.value.trim();
    
    if (name) {
        const newPlaylist = createPlaylist(name);
        addToPlaylist(newPlaylist.id, songId);
        closeModal();
    }
};

const renderSongCard = (song, viewType = 'home') => {
    const div = document.createElement('div');
    div.className = 'song-card glass';
    
    div.innerHTML = `
        <img src="${song.cover}" alt="${song.title}" class="song-cover">
        <div class="song-title">${song.title}</div>
        <div class="song-artist">${song.artist}</div>
        <div class="song-actions">
            <button class="action-btn favorite-btn ${isFavorite(song.id) ? 'active' : ''}" 
                    onclick="toggleFavorite('${song.id}')">
                <i class="fas fa-heart"></i>
            </button>
            <button class="action-btn" onclick="showAddToPlaylistModal('${song.id}')">
                <i class="fas fa-plus"></i>
            </button>
        </div>
    `;
    
    div.addEventListener('click', (e) => {
        if (!e.target.closest('.song-actions')) {
            const index = SONGS.findIndex(s => s.id === song.id);
            playSong(index);
        }
    });
    
    return div;
};

const renderSongs = (songs, viewType) => {
    const content = document.getElementById('main-content-area');
    if (!content) return;
    
    content.innerHTML = '';
    
    if (songs.length === 0) {
        content.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #b3b3b3;">
                <i class="fas fa-music" style="font-size: 48px; margin-bottom: 16px;"></i>
                <p>No hay canciones aquí</p>
            </div>
        `;
        return;
    }
    
    const grid = document.createElement('div');
    grid.className = 'songs-grid';
    
    songs.forEach(song => {
        const card = renderSongCard(song, viewType);
        grid.appendChild(card);
    });
    
    content.appendChild(grid);
    slideIn(grid, 'up');
};

const renderPlaylists = () => {
    const content = document.getElementById('main-content-area');
    if (!content) return;
    
    content.innerHTML = `
        <h2 class="section-title">Tus Playlists</h2>
        <div class="playlists-grid" id="playlists-grid"></div>
    `;
    
    const grid = document.getElementById('playlists-grid');
    
    const createBtn = document.createElement('button');
    createBtn.className = 'playlist-card create-playlist-btn glass';
    createBtn.innerHTML = `
        <div class="playlist-icon">+</div>
        <div>Crear nueva playlist</div>
    `;
    createBtn.addEventListener('click', showPlaylistModal);
    grid.appendChild(createBtn);
    
    // Playlists existentes
    playlists.forEach(playlist => {
        const card = document.createElement('div');
        card.className = 'playlist-card glass';
        card.innerHTML = `
            <div class="playlist-icon"><i class="fas fa-music"></i></div>
            <div class="song-title">${playlist.name}</div>
            <div class="song-artist">${playlist.songs.length} canciones</div>
        `;
        
        card.addEventListener('click', () => {
            navigateTo('playlist-' + playlist.id);
            renderSongs(playlist.songs, 'playlist-' + playlist.id);
        });
        
        grid.appendChild(card);
    });
    
    slideIn(grid, 'up');
};

const renderHome = () => {
    const content = document.getElementById('main-content-area');
    if (!content) return;
    
    content.innerHTML = `
        <h2 class="section-title">Tus Favoritos</h2>
        <div id="favorites-section"></div>
        
        <h2 class="section-title" style="margin-top: 40px;">Escuchados Recientemente</h2>
        <div id="recent-section"></div>
        
        <h2 class="section-title" style="margin-top: 40px;">Todas las Canciones</h2>
        <div id="all-songs-section"></div>
    `;
    
    const favSection = document.getElementById('favorites-section');
    if (favorites.length > 0) {
        const favGrid = document.createElement('div');
        favGrid.className = 'songs-grid';
        favorites.slice(0, 5).forEach(song => {
            favGrid.appendChild(renderSongCard(song, 'home'));
        });
        favSection.appendChild(favGrid);
        slideIn(favGrid, 'up');
    } else {
        favSection.innerHTML = '<p style="color: #b3b3b3; margin-bottom: 40px;">Aún no tienes favoritos</p>';
    }
    
    // Renderizar recientes
    const recentSection = document.getElementById('recent-section');
    if (recentSongs.length > 0) {
        const recentGrid = document.createElement('div');
        recentGrid.className = 'songs-grid';
        recentSongs.forEach(song => {
            recentGrid.appendChild(renderSongCard(song, 'home'));
        });
        recentSection.appendChild(recentGrid);
        slideIn(recentGrid, 'up');
    } else {
        recentSection.innerHTML = '<p style="color: #b3b3b3; margin-bottom: 40px;">Aún no has escuchado canciones</p>';
    }
    
    // Renderizar todas las canciones
    const allSongsSection = document.getElementById('all-songs-section');
    const allSongsGrid = document.createElement('div');
    allSongsGrid.className = 'songs-grid';
    SONGS.forEach(song => {
        allSongsGrid.appendChild(renderSongCard(song, 'home'));
    });
    allSongsSection.appendChild(allSongsGrid);
    slideIn(allSongsGrid, 'up');
};

const navigateTo = (view) => {
    currentView = view;
    
    // Actualizar navegación activa
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNav = document.querySelector(`[data-view="${view}"]`);
    if (activeNav) {
        activeNav.classList.add('active');
    }
    
    // Renderizar vista correspondiente
    switch(view) {
        case 'home':
            renderHome();
            break;
        case 'favorites':
            renderSongs(favorites, 'favorites');
            break;
        case 'recent':
            renderSongs(recentSongs, 'recent');
            break;
        case 'playlists':
            renderPlaylists();
            break;
        default:
            if (view.startsWith('playlist-')) {
                const playlistId = view.replace('playlist-', '');
                const playlist = playlists.find(p => p.id === playlistId);
                if (playlist) {
                    renderSongs(playlist.songs, view);
                }
            }
    }
};

const simulateGoogleAuth = () => {
    
    const user = {
        displayName: "Usuario Sorex",
        email: "usuario@sorex.com",
        photoURL: "https://i.pravatar.cc/150?img=3"
    };
    
    currentUser = user;
    saveToLocalStorage('currentUser', user);
    updateUserUI();
};

const logout = () => {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserUI();
};

const updateUserUI = () => {
    const userSection = document.querySelector('.user-section');
    if (!userSection) return;
    
    userSection.innerHTML = '';
    
    if (currentUser) {
        userSection.innerHTML = `
            <div class="user-info glass" onclick="logout()">
                <img src="${currentUser.photoURL}" alt="${currentUser.displayName}" class="user-avatar">
                <span>${currentUser.displayName}</span>
            </div>
        `;
    } else {
        userSection.innerHTML = `
            <button class="login-btn glass" onclick="simulateGoogleAuth()">
                <i class="fab fa-google"></i> Iniciar sesión
            </button>
        `;
    }
};

const initApp = () => {
    // Inyectar estilos
    injectStyles();
    
    // Cargar datos del localStorage
    favorites = loadFromLocalStorage('favorites', []);
    recentSongs = loadFromLocalStorage('recentSongs', []);
    playlists = loadFromLocalStorage('playlists', []);
    currentUser = loadFromLocalStorage('currentUser', null);
    
    document.body.innerHTML = '';
    
    const appContainer = document.createElement('div');
    appContainer.className = 'app-container';
    
    appContainer.innerHTML = `
        <aside class="sidebar glass">
            <div class="logo-container">
                <img src="${LOGO_URL}" alt="Sorex" class="logo">
            </div>
            <div class="nav-item active" data-view="home">
                <i class="nav-icon fas fa-home"></i>
                <span>Inicio</span>
            </div>
            <div class="nav-item" data-view="favorites">
                <i class="nav-icon fas fa-heart"></i>
                <span>Tus Favoritos</span>
            </div>
            <div class="nav-item" data-view="recent">
                <i class="nav-icon fas fa-history"></i>
                <span>Recientes</span>
            </div>
            <div class="nav-item" data-view="playlists">
                <i class="nav-icon fas fa-list"></i>
                <span>Playlists</span>
            </div>
        </aside>
        
        <header class="header glass">
            <div class="search-bar">
                <input type="text" class="search-input" placeholder="Buscar canciones, artistas...">
            </div>
            <div class="user-section" id="user-section">
                <!-- Aquí se carga la info del usuario -->
            </div>
        </header>
        
        <main class="main-content">
            <div id="main-content-area">
                <!-- Contenido dinámico -->
            </div>
        </main>
        
        <!-- Player principal -->
        <footer class="player glass">
            <div class="player-info">
                <img src="${SONGS[0].cover}" alt="Cover" class="player-cover">
                <div class="player-text">
                    <div class="player-title">${SONGS[0].title}</div>
                    <div class="player-artist">${SONGS[0].artist}</div>
                </div>
            </div>
            
            <div class="player-controls">
                <div class="control-buttons">
                    <button class="control-btn" onclick="playPrevSong()">
                        <i class="fas fa-step-backward"></i>
                    </button>
                    <button class="control-btn play-btn" onclick="togglePlayPause()">
                        <i class="fas fa-play"></i>
                    </button>
                    <button class="control-btn" onclick="playNextSong()">
                        <i class="fas fa-step-forward"></i>
                    </button>
                </div>
                <div class="progress-container">
                    <span class="time current-time">0:00</span>
                    <div class="progress-bar" onclick="seekSong(event)">
                        <div class="progress"></div>
                    </div>
                    <span class="time duration">0:00</span>
                </div>
            </div>
            
            <div class="player-extra">
                <button class="control-btn">
                    <i class="fas fa-volume-up"></i>
                </button>
            </div>
        </footer>
        
        <!-- Mini player flotante -->
        <div class="mini-player glass">
            <div style="display: flex; align-items: center; gap: 12px;">
                <img src="${SONGS[0].cover}" alt="Cover" style="width: 40px; height: 40px; border-radius: 8px;">
                <div>
                    <div style="font-size: 14px; font-weight: 600;">${SONGS[0].title}</div>
                    <div style="font-size: 12px; color: #b3b3b3;">${SONGS[0].artist}</div>
                </div>
                <button class="control-btn" onclick="togglePlayPause()" style="margin-left: auto;">
                    <i class="fas fa-play"></i>
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(appContainer);
    
    // Añadir FontAwesome
    const fontAwesome = document.createElement('link');
    fontAwesome.rel = 'stylesheet';
    fontAwesome.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(fontAwesome);
    
    initPlayer();
    
    setupEventListeners();
    
    updateUserUI();
    
    navigateTo('home');
    
    window.addEventListener('scroll', updateMiniPlayer);
    
    setTimeout(() => {
        fadeIn(appContainer);
    }, 100);
};

const setupEventListeners = () => {
    // Navegación
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const view = item.getAttribute('data-view');
            navigateTo(view);
        });
    });
    
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            if (searchTerm.length > 2) {
                const filteredSongs = SONGS.filter(song => 
                    song.title.toLowerCase().includes(searchTerm) || 
                    song.artist.toLowerCase().includes(searchTerm)
                );
                renderSongs(filteredSongs, 'search');
            } else if (searchTerm.length === 0) {
                navigateTo(currentView);
            }
        });
    }
};


if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
