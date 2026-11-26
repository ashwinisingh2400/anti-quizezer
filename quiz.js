const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which keyword is used to declare a block-scoped variable in modern JavaScript?",
    answer: "let"
  },
  {
    question: "Which built-in JavaScript method converts a string to all lowercase letters?",
    answer: "tolowercase"
  },
  {
    question: "What symbol is used for single-line comments in JavaScript?",
    answer: "//"
  },
  {
    question: "Which JavaScript dialog box function is used to take text input from the user?",
    answer: "prompt"
  },
  {
    question: "Which data type in JavaScript represents true or false values?",
    answer: "boolean"
  }
];

function runQuiz() {
  let score = 0;
  const totalQuestions = quizQuestions.length;

  alert("Welcome to Anti Quizzer!\nClick OK to begin.");

  for (let i = 0; i < totalQuestions; i++) {
    const currentItem = quizQuestions[i];
    const userInput = prompt(`Question ${i + 1} of ${totalQuestions}:\n${currentItem.question}`);

    if (userInput === null) {
      alert(`Question skipped!\nThe correct answer was: "${currentItem.answer}"`);
      continue;
    }

    const normalizedInput = userInput.trim().toLowerCase();
    const correctAnswer = currentItem.answer.trim().toLowerCase();

    if (normalizedInput === correctAnswer) {
      score++;
      alert("Correct! Great job!");
    } else {
      alert(`Incorrect.\nThe correct answer is: "${currentItem.answer}"`);
    }
  }

  const percentage = Math.round((score / totalQuestions) * 100);
  let feedbackMessage = "";

  if (percentage === 100) {
    feedbackMessage = "Outstanding! Perfect score!";
  } else if (percentage >= 60) {
    feedbackMessage = "Good job! You passed the quiz!";
  } else {
    feedbackMessage = "Keep practicing! You can do better next time!";
  }

  alert(`Quiz Finished!\n\nYour Final Score: ${score} / ${totalQuestions} (${percentage}%)\n${feedbackMessage}`);
}

runQuiz();
