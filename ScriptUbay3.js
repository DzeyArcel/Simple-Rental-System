let currentSlide = 0;

function showSlide(index) {
    const slider = document.querySelector('.slider');
    const totalSlides = document.querySelectorAll('.slide').length;

    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }

    const translateValue = -currentSlide * 100 + '%';
    slider.style.transform = 'translateX(' + translateValue + ')';
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}




let isLiked = false;

function toggleHeart() {
    const heart = document.querySelector('.heart');
    isLiked = !isLiked;

    if (isLiked) {
        heart.style.color = 'red';
    } else {
        heart.style.color = '#ccc';
    }
}

const pricePerDay = 250000;

        function calculateTotal() {
            // Get the number of days from the input
            const numberOfDays = document.getElementById("days").value;

            // Calculate the total cost
            const totalCost = numberOfDays * pricePerDay;

            // Display the total cost on the page
            document.getElementById("totalCost").textContent = totalCost;
        }