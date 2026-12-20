document.addEventListener('DOMContentLoaded', function() {
        // 1. Select all filter buttons and the search input
        const buttons = document.querySelectorAll('.filter-btn');
        const searchInput = document.getElementById('hero-search-input');

        // 2. Loop through each button to add a click event
        buttons.forEach(button => {
            button.addEventListener('click', function() {
                
                // A. RESET: Make all buttons look "inactive" (Outline style)
                buttons.forEach(btn => {
                    btn.classList.remove('btn-accent-orange', 'fw-bold', 'text-white');
                    btn.classList.add('btn-outline-light');
                });

                // B. ACTIVE: Make the clicked button look "active" (Filled Green style)
                // Note: We use 'btn-accent-orange' because your CSS maps that class to the Green color
                this.classList.remove('btn-outline-light');
                this.classList.add('btn-accent-orange', 'fw-bold', 'text-white');

                // C. UPDATE SEARCH: Change the placeholder text based on button text
                const category = this.innerText.trim();
                searchInput.placeholder = `Search ${category} in location (e.g. Koramangala)`;
                
                // Optional: Add a small animation effect to the search bar to draw attention
                searchInput.parentElement.style.transform = "scale(1.02)";
                setTimeout(() => {
                    searchInput.parentElement.style.transform = "scale(1)";
                }, 200);
            });
        });
    });
    document.addEventListener('DOMContentLoaded', function() {
        
        // --- Logic for Hero Filter Buttons (PG, 1BHK, etc.) ---
        const heroButtons = document.querySelectorAll('.filter-btn');
        const searchInput = document.getElementById('hero-search-input');

        heroButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Reset all hero buttons to blue
                heroButtons.forEach(btn => {
                    btn.classList.remove('btn-accent-orange');
                    btn.classList.add('btn-hero-blue');
                });
                // Make the clicked hero button green
                this.classList.remove('btn-hero-blue');
                this.classList.add('btn-accent-orange');
                
                // Update search placeholder
                const category = this.innerText.trim();
                searchInput.placeholder = `Search ${category} in location (e.g. Koramangala)`;
            });
        });

        // --- NEW: Logic for Header Nav Buttons (Home, About, etc.) ---
        const navButtons = document.querySelectorAll('.nav-filter-btn');

        navButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Reset all nav buttons to blue
                navButtons.forEach(btn => {
                    btn.classList.remove('btn-accent-orange');
                    btn.classList.add('btn-hero-blue');
                });
                // Make the clicked nav button green
                this.classList.remove('btn-hero-blue');
                this.classList.add('btn-accent-orange');
            });
        });

    });