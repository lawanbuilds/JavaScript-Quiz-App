const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language",
    ],
    correctAnswer: "Hyper Text Markup Language",
  },
  {
    question: "Which keyword declares a variable that can be reassigned?",
    options: ["const", "let", "static", "final"],
    correctAnswer: "let",
  },
  {
    question: "Which symbol is used for a single-line comment in JavaScript?",
    options: ["<!-- -->", "//", "/* */", "#"],
    correctAnswer: "//",
  },
  {
    question: "Which method prints a message to the browser console?",
    options: ["console.log()", "print()", "document.write()", "alert.log()"],
    correctAnswer: "console.log()",
  },
  {
    question: "Which data type represents true or false?",
    options: ["String", "Number", "Boolean", "Object"],
    correctAnswer: "Boolean",
  },
  {
    question: "Which method adds an item to the end of an array?",
    options: ["pop()", "shift()", "push()", "unshift()"],
    correctAnswer: "push()",
  },
  {
    question: "Which operator checks both value and type equality?",
    options: ["==", "=", "===", "!="],
    correctAnswer: "===",
  },
  {
    question: "Which keyword is used to define a function?",
    options: ["function", "method", "define", "func"],
    correctAnswer: "function",
  },
];

// Quiz variables
let currentQuestionIndex = 0;
let score = 0;

// HTML elements
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const progressElement = document.getElementById("progress");
const nextButton = document.getElementById("next-btn");
const resultElement = document.getElementById("result");
const restartButton = document.getElementById("restart-btn");

// Display question
function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];

  questionElement.textContent = currentQuestion.question;

  progressElement.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;

  optionsElement.innerHTML = "";
  resultElement.textContent = "";

  nextButton.hidden = true;
  restartButton.hidden = true;

  currentQuestion.options.forEach((option) => {
    const button = document.createElement("button");

    button.textContent = option;

    button.addEventListener("click", () => {
      const allButtons = optionsElement.querySelectorAll("button");

      if (option === currentQuestion.correctAnswer) {
        button.classList.add("correct");
        score++;
      } else {
        button.classList.add("wrong");

        allButtons.forEach((btn) => {
          if (btn.textContent === currentQuestion.correctAnswer) {
            btn.classList.add("correct");
          }
        });
      }

      allButtons.forEach((btn) => {
        btn.disabled = true;
      });

      nextButton.hidden = false;
    });

    optionsElement.appendChild(button);
  });
}

// Next Question functionality
nextButton.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// Display final result with feedback
function showResult() {
  questionElement.textContent = "";
  optionsElement.innerHTML = "";
  progressElement.textContent = "";

  let feedback = "";

  if (score >= 7) {
    feedback = "Excellent! You did a great job!";
  } else if (score >= 5) {
    feedback = "Good job! Keep it up!";
  } else if (score >= 3) {
    feedback = "Keep practicing. You can improve!";
  } else {
    feedback = "Don't give up! Try again!";
  }

  resultElement.textContent = `You scored ${score} out of ${questions.length}. ${feedback}`;

  nextButton.hidden = true;
  restartButton.hidden = false;
}

// Restart quiz
restartButton.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;

  showQuestion();
});

// Start quiz
showQuestion();
