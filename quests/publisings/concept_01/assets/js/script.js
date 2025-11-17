document.addEventListener('DOMContentLoaded', () => {
    const activityCardsContainer = document.querySelector('#activity-cards .row');
    const filterButtons = document.getElementById('filter-buttons');

    // Function to render activity cards
    const renderCards = (filteredActivities) => {
        activityCardsContainer.innerHTML = ''; // Clear existing cards
        filteredActivities.forEach(activity => {
            const card = `
                <div class="col">
                    <div class="card h-100">
                        <img src="${activity.image}" class="card-img-top" alt="${activity.title}">
                        <div class="card-body">
                            <h5 class="card-title">${activity.title}</h5>
                            <p class="card-text">${activity.description}</p>
                        </div>
                    </div>
                </div>
            `;
            activityCardsContainer.insertAdjacentHTML('beforeend', card);
        });
    };

    // Initial render of all activities
    renderCards(activities);

    // Event listener for filter buttons
    filterButtons.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            const filter = e.target.dataset.filter;
            
            // Remove active class from all buttons and add to the clicked one
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');

            if (filter === 'all') {
                renderCards(activities);
            } else {
                const filteredActivities = activities.filter(activity => activity.tags.includes(filter));
                renderCards(filteredActivities);
            }
        }
    });
});
