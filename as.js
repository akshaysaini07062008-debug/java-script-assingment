const quizQuestions = [
  {
    question: "Which keyword declares a block-scoped variable that cannot be reassigned?",
    answer: "const"
  },
  {
    question: "Which array method adds one or more elements to the end of an array?",
    answer: "push"
  },
  {
    question: "Which string method removes whitespace from both ends of a string?",
    answer: "trim"
  },
  {
    question: "What operator checks strict equality (both value and type) in JavaScript?",
    answer: "==="
  },
  {
    question: "Which loop is ideal when you know the exact number of iterations in advance?",
    answer: "for"
  }
];

// 2. Function to Run the Quiz
function runQuiz() {
  // 3. Score Initialization
  let score = 0;

  // 4. Loop Through Questions
  for (let i = 0; i < quizQuestions.length; i++) {
    const currentItem = quizQuestions[i];

    // 5. Prompt for User Input
    const rawInput = prompt(`Question ${i + 1} of ${quizQuestions.length}:\n${currentItem.question}`);

    // Handle if user clicks Cancel (null) safely, otherwise normalize input
    const userAnswer = rawInput ? rawInput.toLowerCase().trim() : "";
    const correctAnswer = currentItem.answer.toLowerCase().trim();

    // 7 & 8. Check the Answer and Provide Immediate Feedback
    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! Nice job.");
    } else {
      alert(`Incorrect! The correct answer is: ${currentItem.answer}`);
    }
  }

  // 9. Display the Final Score
  alert(`Quiz Complete! Your final score is ${score} out of ${quizQuestions.length}.`);
}

// 10. Run the Quiz in the Browser Console
runQuiz();