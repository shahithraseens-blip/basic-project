document.addEventListener("DOMContentLoaded", () => {
    const boxes = document.querySelectorAll(".box");
    const board = document.getElementById("board");

    // Clear previous highlights
    function removeHighlights() {
        boxes.forEach(box => box.classList.remove("highlight"));
    }

    // Add click event to the whole board (Event Delegation)
    board.addEventListener("click", (e) => {
        // Check if the clicked element is a box
        if (e.target.classList.contains("box")) {
            removeHighlights(); // Reset board

            const target = e.target;
            
            // Get coordinates from data attributes
            const r = parseInt(target.dataset.r);
            const c = parseInt(target.dataset.c);

            // Loop through all boxes to check if they are diagonal
            boxes.forEach(box => {
                const boxR = parseInt(box.dataset.r);
                const boxC = parseInt(box.dataset.c);

                // Logic for diagonals:
                // 1. Top-left to Bottom-right: (row - col) is constant
                // 2. Top-right to Bottom-left: (row + col) is constant
                if (r - c === boxR - boxC || r + c === boxR + boxC) {
                    box.classList.add("highlight");
                }
            });
        }
    });
});