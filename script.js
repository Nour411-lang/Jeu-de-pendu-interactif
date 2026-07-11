document.addEventListener('DOMContentLoaded', function() {
    const wordDisplay = document.getElementById('wordDisplay');
    const scoreElement = document.getElementById('score');
    const errorsElement = document.getElementById('errors');
    const streakElement = document.getElementById('streak');
    const messageElement = document.getElementById('message');
    const hintBtn = document.getElementById('hintBtn');
    const newGameBtn = document.getElementById('newGameBtn');
    const resetScoreBtn = document.getElementById('resetScoreBtn');
    const keyboardRows = [
        document.getElementById('keyboardRow1'),
        document.getElementById('keyboardRow2'),
        document.getElementById('keyboardRow3')
    ];
    
    const hangmanParts = [
        document.querySelector('.head'),
        document.querySelector('.body'),
        document.querySelector('.left-arm'),
        document.querySelector('.right-arm'),
        document.querySelector('.left-leg'),
        document.querySelector('.right-leg')
    ];
    
    const keyboardLayout = [
        ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
        ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
    ];
    
    const words = [
        "JAVASCRIPT", "HANGMAN", "PROGRAMMING", "COMPUTER", "ALGORITHM",
        "DATABASE", "FUNCTION", "VARIABLE", "CONSTANT", "DEVELOPER",
        "FRAMEWORK", "LIBRARY", "SYNTAX", "ITERATION", "RECURSION",
        "ASYNCHRONOUS", "CALLBACK", "PROMISE", "RESPONSIVE", "ANIMATION",
        "INTERFACE", "KEYBOARD", "NETWORK", "SECURITY", "ENCRYPTION",
        "AUTHENTICATION", "AUTHORIZATION", "COMPONENT", "CONTAINER",
        "FLEXBOX", "GRID", "TRANSITION", "TRANSFORM", "KEYFRAME",
        "VIEWPORT", "METADATA", "SEMANTIC", "ACCESSIBILITY", "VALIDATION",
        "DEBUGGING", "COMPILATION", "EXECUTION", "RUNTIME", "PARADIGM",
        "INHERITANCE", "POLYMORPHISM", "ENCAPSULATION", "ABSTRACTION",
        "MODULARITY", "MAINTAINABILITY", "SCALABILITY", "PERFORMANCE",
        "OPTIMIZATION", "EFFICIENCY", "ROBUSTNESS", "RELIABILITY"
    ];
    
    let currentWord = '';
    let guessedLetters = [];
    let errors = 0;
    let score = 0;
    let streak = 0;
    let gameActive = true;
    let maxErrors = 6;
    
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    
    function initKeyboard() {
        keyboardLayout.forEach((row, rowIndex) => {
            row.forEach(letter => {
                const key = document.createElement('div');
                key.className = 'key';
                key.textContent = letter;
                key.dataset.letter = letter;
                
                key.addEventListener('click', () => handleLetterClick(letter));
                
                keyboardRows[rowIndex].appendChild(key);
            });
        });
    }
    
    function getRandomWord() {
        const randomIndex = Math.floor(Math.random() * words.length);
        return words[randomIndex];
    }
    
    function newGame() {
        currentWord = getRandomWord();
        guessedLetters = [];
        errors = 0;
        gameActive = true;
        
        updateWordDisplay();
        updateErrorsDisplay();
        resetHangman();
        resetKeyboard();
        hideMessage();
    }
    
    function updateWordDisplay() {
        wordDisplay.innerHTML = '';
        
        currentWord.split('').forEach(letter => {
            const letterElement = document.createElement('div');
            letterElement.className = 'letter';
            
            if (guessedLetters.includes(letter) || !gameActive) {
                letterElement.textContent = letter;
                letterElement.classList.add('revealed');
            } else {
                letterElement.textContent = '_';
            }
            
            wordDisplay.appendChild(letterElement);
        });
        
        checkWinCondition();
    }
    
    function updateErrorsDisplay() {
        errorsElement.textContent = `${errors}/${maxErrors}`;
        
        for (let i = 0; i < hangmanParts.length; i++) {
            if (i < errors) {
                hangmanParts[i].style.opacity = '1';
            } else {
                hangmanParts[i].style.opacity = '0';
            }
        }
    }
    
    function resetHangman() {
        hangmanParts.forEach(part => {
            part.style.opacity = '0';
        });
    }
    
    function resetKeyboard() {
        document.querySelectorAll('.key').forEach(key => {
            key.classList.remove('correct', 'incorrect', 'disabled');
        });
    }
    
    function handleLetterClick(letter) {
        if (!gameActive || guessedLetters.includes(letter)) return;
        
        guessedLetters.push(letter);
        const keyElement = document.querySelector(`.key[data-letter="${letter}"]`);
        
        if (currentWord.includes(letter)) {
            keyElement.classList.add('correct');
            updateWordDisplay();
        } else {
            keyElement.classList.add('incorrect');
            errors++;
            updateErrorsDisplay();
            
            if (errors >= maxErrors) {
                gameOver(false);
            }
        }
        
        keyElement.classList.add('disabled');
    }
    
    function checkWinCondition() {
        const wordGuessed = currentWord.split('').every(letter => 
            guessedLetters.includes(letter)
        );
        
        if (wordGuessed) {
            gameOver(true);
        }
    }
    
    function gameOver(isWin) {
        gameActive = false;
        
        if (isWin) {
            streak++;
            score += 100;
            
            if (errors === 0) {
                score += 50;
            }
            
            showMessage('Congratulations! You won!', 'win');
        } else {
            streak = 0;
            showMessage(`Game over! The word was: ${currentWord}`, 'lose');
            
            setTimeout(() => {
                updateWordDisplay();
            }, 500);
        }
        
        updateScore();
        updateStreak();
    }
    
    function showMessage(text, type) {
        messageElement.textContent = text;
        messageElement.className = `message ${type} show`;
        
        setTimeout(() => {
            messageElement.classList.remove('show');
        }, 3000);
    }
    
    function hideMessage() {
        messageElement.classList.remove('show');
    }
    
    function updateScore() {
        scoreElement.textContent = score;
    }
    
    function updateStreak() {
        streakElement.textContent = streak;
    }
    
    function getHint() {
        if (!gameActive || errors >= maxErrors - 1) return;
        
        const unguessedLetters = currentWord.split('').filter(letter => 
            !guessedLetters.includes(letter)
        );
        
        if (unguessedLetters.length === 0) return;
        
        const randomLetter = unguessedLetters[Math.floor(Math.random() * unguessedLetters.length)];
        
        if (!guessedLetters.includes(randomLetter)) {
            guessedLetters.push(randomLetter);
            const keyElement = document.querySelector(`.key[data-letter="${randomLetter}"]`);
            keyElement.classList.add('correct', 'disabled');
            
            errors++;
            updateErrorsDisplay();
            updateWordDisplay();
            
            showMessage(`Hint: The word contains the letter "${randomLetter}"`, 'hint');
            
            if (errors >= maxErrors) {
                gameOver(false);
            }
        }
    }
    
    function resetScore() {
        score = 0;
        streak = 0;
        updateScore();
        updateStreak();
        showMessage('Score reset to zero!', 'hint');
    }
    
    hintBtn.addEventListener('click', getHint);
    newGameBtn.addEventListener('click', newGame);
    resetScoreBtn.addEventListener('click', resetScore);
    
    document.addEventListener('keydown', function(event) {
        if (!gameActive) return;
        
        const key = event.key.toUpperCase();
        
        if (alphabet.includes(key) && !guessedLetters.includes(key)) {
            handleLetterClick(key);
        }
        
        if (event.key === 'Enter') {
            newGame();
        }
        
        if (event.key === ' ' || event.key === 'Spacebar') {
            event.preventDefault();
            getHint();
        }
    });
    
    initKeyboard();
    newGame();
    updateScore();
    updateStreak();
});