const score = JSON.parse(localStorage.getItem('score')) || {
            wins: 0,
            losses: 0,
            ties: 0
        };

        function gamePlay(playerMove) {
            const computerMove = pickcomputerMove();

            let result = '';
            if (playerMove === 'rock') {
                if (computerMove === 'rock') {
                    result = 'Tie.';
                } else if (computerMove === 'paper') {
                    result = 'You Lose.';
                } else if (computerMove === 'scissors') {
                    result = 'You win.'
                };

            } else if (playerMove === 'paper') {
                if (computerMove === 'rock') {
                    result = 'You win.';
                } else if (computerMove === 'paper') {
                    result = 'Tie.';
                } else if (computerMove === 'scissors') {
                    result = 'You lose.'
                };
            } else if (playerMove === 'scissors') {
                if (computerMove === 'rock') {
                    result = 'You Lose.';
                } else if (computerMove === 'paper') {
                    result = 'You win.';
                } else if (computerMove === 'scissors') {
                    result = 'Tie.'
                };
            }

            // added values to scores
            if (result === 'You win.') {
                score.wins = score.wins + 1;
            } else if (result === 'You Lose.') {
                score.losses = score.losses + 1;
            } else if (result === 'Tie.') {
                score.ties = score.ties + 1;
            }

            // set item in the local storage and converted score object to string
            localStorage.setItem('score', JSON.stringify(score));

            updateScoreElement();
            document.querySelector('.js-result').innerHTML = `${result}`;

            document.querySelector('.js-moves')
        .innerHTML = `You
            <img class="move-image" src="./assets/${playerMove}-emoji.png" alt="player mover">
            <img class="move-image" src="./assets/${computerMove}-emoji.png" alt="computer mover">
            Computer`;


//             alert(`You picked ${playerMove}. Computer picked ${computerMove}. ${result}
// Wins: ${score.wins}, Loses: ${score.losses}, Ties: ${score.ties}`);

        }

        function updateScoreElement() {
             document.body.querySelector('.js-score')
        .innerHTML = `Wins: ${score.wins}, Loses: ${score.losses}, Ties: ${score.ties}`;
        };

        function updateResultElement() {
            document.querySelector('.js-result').innerHTML = `${result}`;
        };

        function pickcomputerMove() {
            const randomNumber = Math.random();
            let computerMove = '';

            if (randomNumber >= 0 && randomNumber < 1 / 3) {
                computerMove = 'rock';
            } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
                computerMove = 'paper';
            } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
                computerMove = 'scissors';
            };

            return computerMove;
        }