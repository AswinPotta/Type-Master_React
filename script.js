    const sentences = [
        "The quick brown fox jumps over the lazy dog.",
        "She sells seashells by the seashore!",
        "How much wood would a woodchuck chuck if a woodchuck could chuck wood?",
        "Peter Piper picked a peck of pickled peppers.",
        "A journey of a thousand miles begins with a single step.",
        "To be or not to be, that is the question.",
        "All that glitters is not gold.",
        "Beauty is in the eye of the beholder.",
        "Actions speak louder than words.",
        "The pen is mightier than the sword.",
        "When in Rome, do as the Romans do.",
        "A picture is worth a thousand words.",
    ]

    let currentSentences = [];
    let startTime;
    let interval;
    let timerInterval;
    let testDuration = 30;

    document.addEventListener("DOMContentLoaded", function() {
        const urlParams = new URLSearchParams(window.location.search);
        const time_param = urlParams.get('time');
        if (time_param) {
            testDuration = parseInt(time_param, 10);
            const limitBox = document.querySelector('.limits-box');
            if (limitBox) {
                limitBox.innerHTML = `<span class="yellow">Time Limit:</span> ${testDuration} seconds`;
            }
        }
    });

    function startTest() {
        if (sentences.length < 10) {
            alert("Not enough sentences available. Please add more sentences.");
            return;
        }

        currentSentences = [];
        for (let i = 0; i < 10; i++) {
            const randomIndex = Math.floor(Math.random() * sentences.length);
            currentSentences.push(sentences[randomIndex]);
        }
        document.getElementById("sentence").innerText = currentSentences.join(" ");

        const inputField = document.getElementById("inputField");
        inputField.disabled = false;
        inputField.value = "";
        inputField.focus();

        startTime = new Date().getTime();

        document.getElementById("result").innerText = "";

        clearInterval(interval);
        interval = setInterval(checkTime, 1000);

        clearInterval(timerInterval);
        timerInterval = setInterval(updateTimer, 1000);
    }

    function checkTime() {
        const currentTime = new Date().getTime();
        const elapsedTime = (currentTime - startTime) / 1000;

        if (elapsedTime >= testDuration) {
            clearInterval(interval);
            clearInterval(timerInterval);
            document.getElementById("inputField").disabled = true;

            const typedText = document.getElementById("inputField").value;
            const wordsTyped = typedText.split(" ").filter(word => word.length > 0).length;
            const wordsPerMinute = (wordsTyped / elapsedTime) * 60;

            const errors = calculateErrors();
            const errorPercentage = (errors / wordsTyped) * 100;

            document.getElementById("result").innerHTML = `Speed: <span style="color: #ffd369; font-size: larger;">${wordsPerMinute.toFixed(2)} WPM</span> <span style="color: grey; font-size: larger;">   % of errors <span style="color: #ffd369;"> ${errorPercentage.toFixed(2)}.</span>`;
        }
    }

    function calculateErrors() {
        const inputField = document.getElementById("inputField");
        const typedText = inputField.value.trim();
        const typedWords = typedText.split(" ");
        const sentenceWords = currentSentences.join(" ").split(" ");

        let errors = 0;
        for (let i = 0; i < typedWords.length; i++) {
            if (typedWords[i] !== sentenceWords[i]) {
                errors++;
            }
        }
        return errors;
    }

    function checkInput() {
        const inputField = document.getElementById("inputField");
        const typedText = inputField.value.trim();
        const typedWords = typedText.split(" ");
        const sentenceWords = currentSentences.join(" ").split(" ");

        let html = "";
        for (let i = 0; i < sentenceWords.length; i++) {
            if (typedWords[i] === undefined) {
                html += `<span>${sentenceWords[i]}</span> `;
            } else if (typedWords[i] === sentenceWords[i]) {
                html += `<span class="correct">${sentenceWords[i]}</span> `;
            } else {
                html += `<span class="incorrect">${sentenceWords[i]}</span> `;
            }
        }
        document.getElementById("sentence").innerHTML = html;
    }

    function updateTimer() {
        const currentTime = new Date().getTime();
        const elapsedTime = (currentTime - startTime) / 1000;
        document.getElementById("timer").innerText = `Time: ${elapsedTime.toFixed(0)}s`;
    }

    function redirectToSelection() {
        window.location.href = "selection.html";
    }
    