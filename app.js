/* ==========================================
   도전! 초등 6학년 관용표현 왕 스크립트 (app.js)
   ========================================== */

// 1. 퀴즈 데이터 정의 (초등학교 6학년 교육과정 기반)
const quizData = [
  {
    question: "일이 생각대로 잘 풀리지 않고 꼬여서 몹시 곤란한 상황에 처했을 때 쓰는 표현은 무엇일까요?",
    options: [
      "발을 벗고 나서다",
      "골머리를 앓다",
      "콧대를 꺾다",
      "물을 끼얹은 듯하다"
    ],
    answer: 1, // 0-based index (골머리를 앓다)
    explanation: "머리가 아플 정도로 어떤 문제에 몹시 신경이 쓰이고 해결하기 어렵다는 뜻입니다."
  },
  {
    question: "아주 적극적으로 나서서 도우려고 할 때 쓰는 관용표현은 무엇일까요?",
    options: [
      "발목을 잡히다",
      "손을 빼다",
      "발을 벗고 나서다",
      "어깨를 나란히 하다"
    ],
    answer: 2, // 0-based index (발을 벗고 나서다)
    explanation: "신발까지 벗어 던지고 적극적으로 나설 만큼 정성과 성의를 다해 돕는다는 뜻입니다."
  },
  {
    question: "\"그 소식을 듣자마자 모두가 약속이나 한 듯이 조용해졌다\"를 나타내는 관용표현은 무엇일까요?",
    options: [
      "찬물을 끼얹은 듯하다",
      "귓등으로 듣다",
      "낯을 가리다",
      "코가 납작해지다"
    ],
    answer: 0, // 0-based index (찬물을 끼얹은 듯하다)
    explanation: "갑자기 분위기가 아주 차갑게 가라앉거나 조용해진 상태를 비유하는 말입니다."
  },
  {
    question: "상대방의 기를 꺾어 기를 펴지 못하게 만들거나 잘난 체하는 태도를 고쳐 놓을 때 쓰는 표현은?",
    options: [
      "귀가 얇다",
      "콧대를 꺾다",
      "발을 끊다",
      "입이 무겁다"
    ],
    answer: 1, // 0-based index (콧대를 꺾다)
    explanation: "상대방의 오만함이나 잘난 체하는 기세를 단번에 제압하고 고쳐 놓는다는 뜻입니다."
  },
  {
    question: "다른 사람의 간섭이나 어떤 일 때문에 마음대로 행동하지 못하고 얽매이게 되었을 때 쓰는 말은?",
    options: [
      "손을 맞잡다",
      "발목을 잡히다",
      "눈독을 들이다",
      "낯가죽이 두껍다"
    ],
    answer: 1, // 0-based index (발목을 잡히다)
    explanation: "약점을 잡히거나 어떤 일이나 조건에 얽매여 마음대로 움직일 수 없게 된 상황을 이르는 말입니다."
  }
];

// 2. 상태 관리 변수
let currentQuestionIndex = 0;
let userAnswers = [null, null, null, null, null]; // 사용자 응답 저장 배열 (초기값 null)

// 3. DOM 요소 참조
const mainScreen = document.getElementById("main-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const retryBtn = document.getElementById("retry-btn");

const progressText = document.getElementById("progress-text");
const progressGauge = document.getElementById("progress-gauge");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");

const scoreText = document.getElementById("score-text");
const feedbackMessage = document.getElementById("feedback-message");
const reviewList = document.getElementById("review-list");

// 4. 이벤트 리스너 등록
startBtn.addEventListener("click", startQuiz);
prevBtn.addEventListener("click", goToPrevQuestion);
nextBtn.addEventListener("click", goToNextQuestion);
retryBtn.addEventListener("click", resetQuiz);

// 5. 함수 구현

/**
 * 퀴즈 시작 함수
 */
function startQuiz() {
  mainScreen.classList.add("hidden");
  mainScreen.classList.remove("active");
  quizScreen.classList.remove("hidden");
  quizScreen.classList.add("active");
  
  currentQuestionIndex = 0;
  userAnswers = [null, null, null, null, null];
  
  renderQuestion();
}

/**
 * 질문 및 보기 렌더링 함수
 */
function renderQuestion() {
  const currentData = quizData[currentQuestionIndex];
  
  // 진행 정보 업데이트
  progressText.textContent = `${currentQuestionIndex + 1} / ${quizData.length} 문제`;
  const progressPercent = ((currentQuestionIndex + 1) / quizData.length) * 100;
  progressGauge.style.width = `${progressPercent}%`;
  
  // 질문 텍스트 업데이트
  questionText.textContent = currentData.question;
  
  // 보기 컨테이너 초기화 후 동적 생성
  optionsContainer.innerHTML = "";
  currentData.options.forEach((optionText, index) => {
    const optionCard = document.createElement("div");
    optionCard.className = "option-card";
    
    // 이전에 답변을 선택했다면 강조 클래스 추가
    if (userAnswers[currentQuestionIndex] === index) {
      optionCard.classList.add("selected");
    }
    
    // 보기 내용 마크업 구성
    optionCard.innerHTML = `
      <span class="option-number">${index + 1}</span>
      <span class="option-content">${optionText}</span>
    `;
    
    // 클릭 이벤트 핸들러 바인딩
    optionCard.addEventListener("click", () => selectOption(index));
    optionsContainer.appendChild(optionCard);
  });
  
  // 이전 버튼 활성화 여부
  prevBtn.disabled = currentQuestionIndex === 0;
  
  // 마지막 문제인지 여부에 따라 다음 버튼 텍스트 변경
  if (currentQuestionIndex === quizData.length - 1) {
    nextBtn.textContent = "최종 제출하기 🎉";
  } else {
    nextBtn.textContent = "다음 문제로 ➔";
  }
  
  // 답안을 선택한 상태에서만 다음/제출 버튼 활성화
  updateNavigationButtons();
}

/**
 * 보기 클릭 시 답안 임시 저장 및 화면 갱신
 * @param {number} optionIndex - 선택된 보기의 인덱스 (0~3)
 */
function selectOption(optionIndex) {
  userAnswers[currentQuestionIndex] = optionIndex;
  
  // 보기 디자인 갱신
  const optionCards = optionsContainer.querySelectorAll(".option-card");
  optionCards.forEach((card, index) => {
    if (index === optionIndex) {
      card.classList.add("selected");
    } else {
      card.classList.remove("selected");
    }
  });
  
  updateNavigationButtons();
}

/**
 * 다음/제출 버튼 활성화 제어
 */
function updateNavigationButtons() {
  const isAnswerSelected = userAnswers[currentQuestionIndex] !== null;
  nextBtn.disabled = !isAnswerSelected;
}

/**
 * 이전 문제로 이동
 */
function goToPrevQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    renderQuestion();
  }
}

/**
 * 다음 문제 또는 결과 제출로 이동
 */
function goToNextQuestion() {
  // 마지막 문제에서 제출 버튼을 누른 경우 채점 진행
  if (currentQuestionIndex === quizData.length - 1) {
    submitQuiz();
  } else {
    currentQuestionIndex++;
    renderQuestion();
  }
}

/**
 * 퀴즈 최종 제출 및 채점
 */
function submitQuiz() {
  quizScreen.classList.add("hidden");
  quizScreen.classList.remove("active");
  resultScreen.classList.remove("hidden");
  resultScreen.classList.add("active");
  
  renderResult();
}

/**
 * 결과 및 오답 노트 렌더링
 */
function renderResult() {
  let correctCount = 0;
  
  // 맞힌 문제 개수 카운트
  quizData.forEach((data, index) => {
    if (userAnswers[index] === data.answer) {
      correctCount++;
    }
  });
  
  // 점수 계산 (100점 만점 기준)
  const score = (correctCount / quizData.length) * 100;
  
  // 점수 애니메이션 롤링 효과
  animateScore(score);
  
  // 성취 등급별 메시지 선택
  let feedbackText = "";
  if (score === 100) {
    feedbackText = "대단해요! 당신은 완벽한 관용표현의 달인입니다! 🏆";
  } else if (score >= 80) {
    feedbackText = "멋져요! 관용표현을 아주 잘 이해하고 있군요! 👍";
  } else if (score >= 60) {
    feedbackText = "좋은 시도였어요! 조금만 더 복습하면 달인이 될 수 있어요! 🙂";
  } else {
    feedbackText = "아쉬워요! 관용표현 공부를 조금 더 해볼까요? 📚";
  }
  feedbackMessage.textContent = feedbackText;
  
  // 오답 노트 리스트 초기화 후 재생성
  reviewList.innerHTML = "";
  
  quizData.forEach((data, index) => {
    const isCorrect = userAnswers[index] === data.answer;
    const reviewItem = document.createElement("div");
    reviewItem.className = `review-item ${isCorrect ? 'correct-item' : 'wrong-item'}`;
    
    // 사용자 선택 텍스트와 정답 텍스트
    const userChoiceText = data.options[userAnswers[index]];
    const correctChoiceText = data.options[data.answer];
    
    reviewItem.innerHTML = `
      <div class="review-question">
        <span class="review-badge ${isCorrect ? 'correct' : 'wrong'}">
          ${isCorrect ? '정답' : '오답'}
        </span>
        <strong>Q${index + 1}.</strong> ${data.question}
      </div>
      <div class="review-answers">
        <p class="user-selection">
          👉 <strong>내가 고른 답:</strong> 
          <span class="${isCorrect ? '' : 'wrong-text'}">${userChoiceText}</span>
        </p>
        ${!isCorrect ? `
          <p class="correct-selection">
            🎯 <strong>진짜 정답:</strong> ${correctChoiceText}
          </p>
        ` : ''}
      </div>
      <div class="review-explanation">
        💡 <strong>해설:</strong> ${data.explanation}
      </div>
    `;
    
    reviewList.appendChild(reviewItem);
  });
}

/**
 * 점수 숫자가 올라가는 연출을 적용하는 함수
 * @param {number} targetScore - 목표 점수 (0 ~ 100)
 */
function animateScore(targetScore) {
  let currentVal = 0;
  scoreText.textContent = "0";
  
  if (targetScore === 0) return;
  
  const duration = 800; // 전체 재생 시간 (ms)
  const steps = targetScore / 20; // 20점 단위로 상승
  const intervalTime = duration / steps;
  
  const timer = setInterval(() => {
    currentVal += 20;
    scoreText.textContent = currentVal;
    if (currentVal >= targetScore) {
      clearInterval(timer);
    }
  }, intervalTime);
}

/**
 * 다시 도전하기 함수 (퀴즈 상태 초기화 후 메인 이동)
 */
function resetQuiz() {
  resultScreen.classList.add("hidden");
  resultScreen.classList.remove("active");
  mainScreen.classList.remove("hidden");
  mainScreen.classList.add("active");
  
  currentQuestionIndex = 0;
  userAnswers = [null, null, null, null, null];
}
