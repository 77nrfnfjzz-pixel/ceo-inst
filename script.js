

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
     

           
    