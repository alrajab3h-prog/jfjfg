document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const startScreen = document.getElementById('start-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');
    
    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-btn');
    const quitBtn = document.getElementById('quit-btn');
    const restartBtn = document.getElementById('restart-btn');
    const homeBtn = document.getElementById('home-btn');
    
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const currentQNumEl = document.getElementById('current-q-num');
    const totalQNumEl = document.getElementById('total-q-num');
    const scoreEl = document.getElementById('score');
    const progressBar = document.getElementById('progress-bar');
    
    const finalScoreEl = document.getElementById('final-score');
    const finalTotalEl = document.getElementById('final-total');
    const resultMessageEl = document.getElementById('result-message');

    // Quiz State
    let currentQuestionIndex = 0;
    let score = 0;
    let quizRound = [];
    const questionsPerRound = 10;
    
    // Check if questions data is loaded
    if (typeof questions === 'undefined' || !questions.length) {
        questionText.textContent = "عذراً، حدث خطأ في تحميل بيانات الأسئلة.";
        return;
    }
    
    // Utilities
    const shuffleArray = (array) => {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    };
    
    const switchScreen = (screenToShow) => {
        startScreen.classList.remove('active');
        quizScreen.classList.remove('active');
        resultScreen.classList.remove('active');
        
        // Wait a tiny bit for display none to apply properly
        setTimeout(() => {
            screenToShow.classList.add('active');
        }, 10);
    };
    
    const initQuiz = () => {
        // Reset state
        currentQuestionIndex = 0;
        score = 0;
        scoreEl.textContent = score;
        
        // Select random subset of questions
        const shuffledAll = shuffleArray([...questions]);
        quizRound = shuffledAll.slice(0, questionsPerRound);
        
        totalQNumEl.textContent = questionsPerRound;
        finalTotalEl.textContent = questionsPerRound;
        
        switchScreen(quizScreen);
        
        loadQuestion();
    };
    
    const loadQuestion = () => {
        const currentQ = quizRound[currentQuestionIndex];
        
        // Update Header
        currentQNumEl.textContent = currentQuestionIndex + 1;
        progressBar.style.width = `${((currentQuestionIndex) / questionsPerRound) * 100}%`;
        
        // Set question text
        questionText.textContent = currentQ.question;
        
        // Generate Options
        const options = [currentQ.answer];
        
        // Get 3 random wrong answers safely
        const otherQuestions = questions.filter(q => q.answer !== currentQ.answer);
        const shuffledOthers = shuffleArray([...otherQuestions]);
        
        // Add up to 3 wrong options without duplication in text
        let i = 0;
        while (options.length < 4 && i < shuffledOthers.length) {
            if (!options.includes(shuffledOthers[i].answer)) {
                options.push(shuffledOthers[i].answer);
            }
            i++;
        }
        
        // Shuffle options
        shuffleArray(options);
        
        // Render options
        optionsContainer.innerHTML = '';
        options.forEach(optionText => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = optionText;
            btn.onclick = () => selectOption(btn, currentQ.answer);
            optionsContainer.appendChild(btn);
        });
        
        nextBtn.classList.add('hidden');
    };
    
    const selectOption = (selectedBtn, correctAnswer) => {
        const allBtns = optionsContainer.querySelectorAll('.option-btn');
        allBtns.forEach(btn => btn.disabled = true);
        
        // Check Correctness
        if (selectedBtn.textContent === correctAnswer) {
            selectedBtn.classList.add('correct');
            score++;
            scoreEl.textContent = score;
        } else {
            selectedBtn.classList.add('wrong');
            // Highlight the correct one
            allBtns.forEach(btn => {
                if (btn.textContent === correctAnswer) {
                    btn.classList.add('correct');
                }
            });
        }
        
        // Update progress bar
        progressBar.style.width = `${((currentQuestionIndex + 1) / questionsPerRound) * 100}%`;
        
        // Change button text if it's the last question
        if (currentQuestionIndex === questionsPerRound - 1) {
            nextBtn.textContent = "عرض النتيجة";
        } else {
            nextBtn.textContent = "السؤال التالي";
        }
        
        nextBtn.classList.remove('hidden');
    };
    
    const nextQuestion = () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questionsPerRound) {
            loadQuestion();
        } else {
            showResult();
        }
    };
    
    const showResult = () => {
        switchScreen(resultScreen);
        
        finalScoreEl.textContent = score;
        
        // Set message based on score
        const percentage = score / questionsPerRound;
        if (percentage >= 0.8) {
            resultMessageEl.textContent = "أداء استثنائي! أنت عبقري 🌟🏆";
        } else if (percentage >= 0.5) {
            resultMessageEl.textContent = "أداء جيد! استمر في المحاولة 👍";
        } else {
            resultMessageEl.textContent = "حاول مرة أخرى لتطوير معلوماتك 📚💪";
        }
    };
    
    // Event Listeners
    startBtn.addEventListener('click', initQuiz);
    restartBtn.addEventListener('click', initQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    quitBtn.addEventListener('click', () => switchScreen(startScreen));
    homeBtn.addEventListener('click', () => switchScreen(startScreen));
});
