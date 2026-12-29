

function ToggleAnswer(answerId) {
    const answer = document.getElementById(answerId);
    if (answer.style.display === 'none') {
        answer.style.display = 'block';
    } else {
        answer.style.display = 'none';
    }
}
function sharePage() {
    navigator.share({
        title: "Топ фільмів для перегляду на Новий рік",
        url: window.location.href
    });
}

document.addEventListener('click', function (event) {
    const preview = event.target.closest('.video-preview');

    if (preview) {
        const wrapper = preview.closest('.video-wrapper');
        const videoId = wrapper && wrapper.dataset.videoId;
        const videoTitle = wrapper && wrapper.dataset.videoTitle;

        if (!videoId || !videoTitle) {
            console.error('Video preview is missing its video ID or title.');
            return;
        }

        const iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1';
        iframe.title = videoTitle;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.allowFullscreen = true;
        wrapper.replaceChildren(iframe);
        return;
    }

    const link = event.target.closest('a'); // Adjust this selector as needed

    if (!link || typeof gtag !== 'function') {
        return;
    }

    gtag('event', 'click', {
        event_category: 'Link',
        event_label: link.textContent.trim(),
        link_url: link.href
    });
});
     

           
    