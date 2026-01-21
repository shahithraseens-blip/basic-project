document.addEventListener("DOMContentLoaded", () => {
    const stars = document.querySelectorAll(".fa-star");
    const ratingValue = document.querySelector(".rating-value");
    let currentRating = 0;

    //function to update stars display
    const updateStars = (rating) =>{
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.add("active");
            } else {
                star.classList.remove("active");
            }
        });
    };


    //function to remove hower effect
        
    const handleStarLeave = () => {
        stars.forEach((star) => star.classList.remove("hover"));
        updateStars(currentRating);
        
        };


    //function to handle star hover
     const handleStarHover = (event) => {
        const rating = event.target.dataset.rating;
       stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.add("hover");
            } else {
                star.classList.remove("hover");
            }
        })
     };

     //function to handle star click
     const handleStarClick = (event) => {
        currentRating = parseInt(event.target.dataset.rating);
        ratingValue.textContent = `${currentRating}/5`;
        updateStars(currentRating);
     };

     //add event listeners to stars

      stars.forEach((star) => {
        star.addEventListener("mouseover", handleStarHover);
        star.addEventListener("mouseleave", handleStarLeave);
        star.addEventListener("click", handleStarClick);
      })
});