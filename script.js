const questions = [
  {
    text: "어떤 분위기를 좋아하나요?",
    choices: ["A. 로맨스", "B. 공포/미스터리", "C. 현실적 이야기"]
  },
  {
    text: "어떤 전개가 좋나요?",
    choices: ["A. 감정 중심", "B. 긴장감", "C. 메시지 중심"]
  },
  {
    text: "독서 목적은?",
    choices: ["A. 힐링", "B. 자극", "C. 생각거리"]
  }
];

let current = 0;
let answers = [];

function loadQuestion() {
  const q = questions[current];
  document.getElementById("qText").innerText = q.text;

  const choicesDiv = document.getElementById("choices");
  choicesDiv.innerHTML = "";

  q.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.innerText = choice;
    btn.onclick = () => selectAnswer(choice[0]);
    choicesDiv.appendChild(btn);
  });
}

function selectAnswer(answer) {
  answers.push(answer);
  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("question").style.display = "none";
  document.getElementById("result").style.display = "block";

  let resultText = "";
  const key = answers.join("");

  // 1차 분류 (분위기)
  if (answers[0] === "A") {
    resultText = "오만과 편견 💕";
  } else if (answers[0] === "B") {
    resultText = "프랑켄슈타인 👻";
  } else if (answers[0] === "C") {
    resultText = "위대한 개츠비 ✨";
  }

  // 2차 보정 (특정 조합)
  if (key === "ABB" || key === "BBB") {
    resultText = "1984 🧠";
  }

  if (key === "AAB") {
    resultText = "제인 에어 🌹";
  }

  document.getElementById("resultCard").innerHTML = `
    <h3>${resultText}</h3>
    <p>당신의 취향을 분석한 추천입니다!</p>
  `;
}

loadQuestion();