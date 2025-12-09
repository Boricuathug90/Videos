const videoContainer = document.getElementById('video-container');
const nextVideoButton = document.getElementById('next-video-btn');
const videoUrls = [];

// Fetch video URLs from Videos.txt
fetch('Videos.txt')
    .then(response => response.text())
    .then(text => {
        const lines = text.split('\n').filter(line => line.trim() !== '');
        videoUrls.push(...lines);
        loadRandomVideo();
    });

nextVideoButton.addEventListener('click', loadRandomVideo);

function loadRandomVideo() {
    if (videoUrls.length === 0) {
        videoContainer.innerHTML = '<p>No videos found in Videos.txt</p>';
        return;
    }

    const randomIndex = Math.floor(Math.random() * videoUrls.length);
    const videoUrl = videoUrls[randomIndex];

    if (videoUrl.includes('youtube.com')) {
        loadYouTubeVideo(videoUrl);
    } else if (videoUrl.includes('twitch.tv')) {
        loadTwitchVideo(videoUrl);
    } else {
        videoContainer.innerHTML = `<p>Unsupported video platform: ${videoUrl}</p>`;
    }
}

function loadYouTubeVideo(url) {
    // Extract video ID from URL
    let videoId;
    if (url.includes('watch?v=')) {
        videoId = url.split('v=')[1];
    } else {
        // Handle youtu.be URLs and other variations
        const urlParts = url.split('/');
        videoId = urlParts[urlParts.length -1];
    }
    
    if(videoId.includes('&')){
        videoId = videoId.split('&')[0];
    }

    if (videoId) {
        const embedUrl = `https://www.youtube.com/embed/${videoId}`;
        videoContainer.innerHTML = `<iframe width="100%" height="100%" src="${embedUrl}" frameborder="0" allowfullscreen></iframe>`;
    } else {
        videoContainer.innerHTML = `<p>Invalid YouTube URL. Please use a direct video link.</p>`;
    }
}

function loadTwitchVideo(url) {
    let embedUrl;
    if (url.includes('/videos/')) {
        // Extract video ID from URL for VODs
        const videoId = url.split('/videos/')[1].split('?')[0];
        embedUrl = `https://player.twitch.tv/?video=${videoId}&parent=${window.location.hostname}`;
    } else {
        // Extract channel name from URL for live streams
        const channelName = url.split('/').pop();
        embedUrl = `https://player.twitch.tv/?channel=${channelName}&parent=${window.location.hostname}`;
    }
    videoContainer.innerHTML = `<iframe src="${embedUrl}" height="100%" width="100%" allowfullscreen></iframe>`;
}
