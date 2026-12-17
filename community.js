// LocalStorage keys
const POLL_STORAGE_KEY = "hallbitePoll";
const VOTED_STORAGE_KEY = "hallbiteVoted";
const FEEDBACK_STORAGE_KEY = "hallbiteFeedback";

// Poll elements
const pollForm = document.getElementById("poll-form");
const pollMessage = document.getElementById("poll-message");
const pollResults = document.getElementById("poll-results");

// Feedback elements
const feedbackForm = document.getElementById("feedback-form");
const feedbackCategory = document.getElementById("feedback-category");
const feedbackMessage = document.getElementById("feedback-message");
const feedbackStatus = document.getElementById("feedback-status");
const feedbackBoard = document.getElementById("feedback-board");

// Poll options
const pollOptions = [
    "Chicken Biryani",
    "Paneer Biryani",
    "Masala Dosa",
    "Pav Bhaji"
];

// Get saved poll votes
function getPollVotes() {
    return JSON.parse(localStorage.getItem(POLL_STORAGE_KEY)) || {};
}

// Save poll votes
function savePollVotes(votes) {
    localStorage.setItem(POLL_STORAGE_KEY, JSON.stringify(votes));
}

// Display poll results
function displayPollResults() {
    const votes = getPollVotes();

    const totalVotes = Object.values(votes).reduce(
        (total, count) => total + count,
        0
    );

    pollResults.innerHTML = "<h3>Poll Results</h3>";

    pollOptions.forEach(option => {
        const count = votes[option] || 0;

        const percentage = totalVotes > 0
            ? (count / totalVotes) * 100
            : 0;

        const result = document.createElement("div");
        result.className = "poll-result";

        const label = document.createElement("p");
        label.textContent =
            `${option}: ${count} vote(s) (${percentage.toFixed(1)}%)`;

        const progress = document.createElement("div");
        progress.className = "poll-progress";

        const bar = document.createElement("div");
        bar.className = "poll-progress-bar";
        bar.style.width = `${percentage}%`;

        progress.appendChild(bar);
        result.append(label, progress);

        pollResults.appendChild(result);
    });

    const total = document.createElement("p");
    total.textContent = `Total votes: ${totalVotes}`;
    pollResults.appendChild(total);
}

// Submit poll vote
pollForm.addEventListener("submit", event => {
    event.preventDefault();

    const selectedOption = document.querySelector(
        'input[name="poll"]:checked'
    );

    if (!selectedOption) {
        pollMessage.textContent = "Please select an option.";
        return;
    }

    if (localStorage.getItem(VOTED_STORAGE_KEY) === "true") {
        pollMessage.textContent = "You have already voted.";
        return;
    }

    const votes = getPollVotes();

    votes[selectedOption.value] = (votes[selectedOption.value] || 0) + 1;

    savePollVotes(votes);

    localStorage.setItem(VOTED_STORAGE_KEY, "true");

    pollMessage.textContent = "Thank you! Your vote has been submitted.";

    pollForm.querySelectorAll("input").forEach(input => {
        input.disabled = true;
    });

    displayPollResults();
});

// Check whether the visitor has already voted
function checkPreviousVote() {
    if (localStorage.getItem(VOTED_STORAGE_KEY) === "true") {
        pollMessage.textContent = "You have already voted.";
        pollForm.querySelectorAll("input").forEach(input => {
            input.disabled = true;
        });
    }
}

// Get saved feedback
function getFeedback() {
    return JSON.parse(localStorage.getItem(FEEDBACK_STORAGE_KEY)) || [];
}

// Display feedback
function displayFeedback() {
    const feedbackList = getFeedback();

    feedbackBoard.innerHTML = "";

    if (feedbackList.length === 0) {
        feedbackBoard.textContent = "No feedback submitted yet.";
        return;
    }

    feedbackList.slice().reverse().forEach(item => {
        const card = document.createElement("div");
        card.className = "feedback-item";

        const category = document.createElement("h3");
        category.textContent = item.category;

        const message = document.createElement("p");
        message.textContent = item.message;

        const status = document.createElement("p");
        status.textContent = `Status: ${item.status}`;

        card.append(category, message, status);
        feedbackBoard.appendChild(card);
    });
}

// Submit anonymous feedback
feedbackForm.addEventListener("submit", event => {
    event.preventDefault();

    const category = feedbackCategory.value;
    const message = feedbackMessage.value.trim();

    if (!category || !message) {
        feedbackStatus.textContent = "Please complete all fields.";
        return;
    }

    const feedbackList = getFeedback();

    feedbackList.push({
        category,
        message,
        status: "Pending"
    });

    localStorage.setItem(
        FEEDBACK_STORAGE_KEY,
        JSON.stringify(feedbackList)
    );

    feedbackStatus.textContent =
        "Thank you! Your anonymous feedback has been submitted.";

    feedbackForm.reset();

    displayFeedback();
});

// Initialize page
displayPollResults();
checkPreviousVote();
displayFeedback();