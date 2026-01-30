const quizQuestions = [
    {
        "question": "신라의 삼국통일에 가장 큰 공헌을 한 왕은 누구인가요?",
        "options": ["법흥왕", "진흥왕", "무열왕", "문무왕"],
        "answer": "문무왕"
    },
    {
        "question": "신라가 백제를 멸망시킨 연도는 언제인가요?",
        "options": ["660년", "668년", "676년", "688년"],
        "answer": "660년"
    },
    {
        "question": "백제를 멸망시킬 때 신라와 동맹을 맺었던 나라는 어디인가요?",
        "options": ["고구려", "왜", "당", "말갈"],
        "answer": "당"
    },
    {
        "question": "고구려가 멸망한 연도는 언제인가요?",
        "options": ["660년", "668년", "676년", "688년"],
        "answer": "668년"
    },
    {
        "question": "고구려 멸망 후 신라와 당 사이에 벌어진 전쟁을 무엇이라고 하나요?",
        "options": ["황산벌 전투", "매소성 전투", "기벌포 전투", "살수대첩"],
        "answer": "나당전쟁"
    },
    {
        "question": "삼국통일의 과정에서 신라의 수도는 어디였나요?",
        "options": ["경주", "부여", "평양", "한성"],
        "answer": "경주"
    },
    {
        "question": "나당전쟁의 결과로 신라가 삼국통일을 완성한 연도는 언제인가요?",
        "options": ["660년", "668년", "676년", "688년"],
        "answer": "676년"
    },
    {
        "question": "당나라가 삼국통일에 참여한 주요 목적은 무엇이었나요?",
        "options": ["신라를 돕기 위해", "한반도 전체를 지배하기 위해", "고구려의 위협을 제거하기 위해", "백제와 동맹을 맺기 위해"],
        "answer": "한반도 전체를 지배하기 위해"
    },
    {
        "question": "삼국통일 전쟁에서 활약한 신라의 장군은 누구인가요?",
        "options": ["을지문덕", "계백", "김유신", "연개소문"],
        "answer": "김유신"
    },
    {
        "question": "삼국통일이 한국사에 미친 가장 중요한 영향은 무엇인가요?",
        "options": ["민족문화의 발전", "불교의 확산", "한자의 보급", "철기 문화의 도입"],
        "answer": "민족문화의 발전"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');
const resultContainer = document.getElementById('result');
const totalQuestionsSpan = document.getElementById('total-questions');
const scoreSpan = document.getElementById('score');
const restartButton = document.getElementById('restart-button');

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add('hidden');
    nextButton.classList.remove('hidden');
    nextButton.textContent = '다음 문제';
    showQuestion();
}

function showQuestion() {
    const questionData = quizQuestions[currentQuestionIndex];
    questionElement.textContent = questionData.question;
    optionsContainer.innerHTML = '';
    selectedOption = null;

    questionData.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('option-button');
        button.textContent = option;
        button.addEventListener('click', () => selectOption(button, option, questionData.answer));
        optionsContainer.appendChild(button);
    });
    
    // Disable next button until an option is selected
    nextButton.disabled = true;
}

function selectOption(button, option, correctAnswer) {
    // Clear previous selections
    document.querySelectorAll('.option-button').forEach(btn => {
        btn.classList.remove('selected');
        btn.disabled = true; // Disable all options after selection
    });

    button.classList.add('selected');
    selectedOption = option;

    // Enable next button after an option is selected
    nextButton.disabled = false;

    // Show correct/incorrect immediately for feedback
    if (selectedOption === correctAnswer) {
        button.classList.add('correct');
        score++;
    } else {
        button.classList.add('incorrect');
        // Find and highlight the correct answer
        Array.from(optionsContainer.children).find(btn => btn.textContent === correctAnswer).classList.add('correct');
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('question-container').classList.add('hidden');
    optionsContainer.classList.add('hidden');
    nextButton.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    totalQuestionsSpan.textContent = quizQuestions.length;
    scoreSpan.textContent = score;
}

nextButton.addEventListener('click', nextQuestion);
restartButton.addEventListener('click', () => {
    document.getElementById('question-container').classList.remove('hidden');
    optionsContainer.classList.remove('hidden');
    startQuiz();
});

startQuiz();
