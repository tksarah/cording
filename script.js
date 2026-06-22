const steps = ["intro", "predict", "simulator", "quiz"];

const predictionItems = [
  {
    id: "compiler",
    title: "実行する前に翻訳する",
    description: "ソースコードを別の形に変えてから、まとまって実行します。",
    answer: "コンパイラ",
    explanation: "先に翻訳してから実行するので、実行前に見つかるエラーがあります。",
  },
  {
    id: "interpreter",
    title: "読みながら実行する",
    description: "上から順に読み、処理できるところから結果が出ます。",
    answer: "インタプリタ",
    explanation: "1行ずつ解釈するので、途中まで動いてから止まることがあります。",
  },
  {
    id: "scripting",
    title: "作業をまとめて自動化する",
    description: "毎回同じ手順を、短い命令のまとまりとして動かします。",
    answer: "スクリプティング",
    explanation: "言語の種類というより、作業を手軽に自動化する使い方です。",
  },
];

const predictionChoices = ["コンパイラ", "インタプリタ", "スクリプティング"];

const simulatorData = {
  compiler: {
    title: "コンパイラ",
    panel: "tab-compiler",
    normal: {
      code: [
        "#include <stdio.h>",
        "",
        "int main(void) {",
        "  int price = 120;",
        "  int count = 3;",
        "  printf(\"合計は %d 円\\n\", price * count);",
        "  return 0;",
        "}",
      ],
      steps: [
        {
          title: "ソースコードを書く",
          body: "人が読めるCのコードを用意します。",
          line: 0,
          output: "",
          note: "まだ実行は始まっていません。",
        },
        {
          title: "コンパイルする",
          body: "文法を確認し、機械が実行しやすい形へ翻訳します。",
          line: 5,
          output: "",
          note: "この段階で文法エラーが見つかることがあります。",
        },
        {
          title: "実行ファイルができる",
          body: "翻訳済みのファイルを準備できました。",
          line: null,
          output: "a.exe を作成しました",
          note: "実行するための別ファイルができるイメージです。",
        },
        {
          title: "実行する",
          body: "できあがった実行ファイルを動かします。",
          line: 5,
          output: "合計は 360 円",
          note: "実行時は、翻訳済みのものを動かします。",
        },
      ],
      concepts: [
        ["向いている場面", "高速に動かしたいアプリや、配布するプログラム。"],
        ["メリット", "実行前にまとめて確認でき、実行時の処理が速くなりやすい。"],
        ["注意点", "直すたびに再コンパイルが必要になることがあります。"],
      ],
    },
    error: {
      code: [
        "#include <stdio.h>",
        "",
        "int main(void) {",
        "  int price = 120",
        "  int count = 3;",
        "  printf(\"合計は %d 円\\n\", price * count);",
        "  return 0;",
        "}",
      ],
      steps: [
        {
          title: "ソースコードを書く",
          body: "Cのコードを用意します。",
          line: 3,
          output: "",
          note: "4行目の最後にセミコロンがありません。",
        },
        {
          title: "コンパイルで止まる",
          body: "実行前の翻訳中に文法エラーを発見します。",
          line: 3,
          output: "error: expected ';' before 'int'",
          note: "コンパイラでは、実行ファイルができる前に止まります。",
          error: true,
        },
        {
          title: "実行ファイルは作られない",
          body: "翻訳に失敗したため、実行には進みません。",
          line: null,
          output: "実行できません",
          note: "エラーを直してから、もう一度コンパイルします。",
          error: true,
        },
      ],
      concepts: [
        ["向いている場面", "実行前に文法ミスを見つけたい場面。"],
        ["メリット", "実行する前に止まるので、配布前の確認に向いています。"],
        ["注意点", "エラー表示を読んで、ソースコードを直す必要があります。"],
      ],
    },
  },
  interpreter: {
    title: "インタプリタ",
    panel: "tab-interpreter",
    normal: {
      code: [
        "price = 120",
        "count = 3",
        "total = price * count",
        "print(\"合計は\", total, \"円\")",
        "print(\"計算が終わりました\")",
      ],
      steps: [
        {
          title: "1行目を読む",
          body: "price に 120 を入れます。",
          line: 0,
          output: "",
          note: "上から順に読みながら動きます。",
        },
        {
          title: "2行目を読む",
          body: "count に 3 を入れます。",
          line: 1,
          output: "",
          note: "ここまでの処理はすぐ反映されます。",
        },
        {
          title: "3行目を読む",
          body: "合計を計算します。",
          line: 2,
          output: "",
          note: "必要な値がそろったので計算できます。",
        },
        {
          title: "4行目を読む",
          body: "結果を表示します。",
          line: 3,
          output: "合計は 360 円",
          note: "到達した行から出力が出ます。",
        },
        {
          title: "5行目を読む",
          body: "完了メッセージを表示します。",
          line: 4,
          output: "合計は 360 円\n計算が終わりました",
          note: "最後の行まで読み終えました。",
        },
      ],
      concepts: [
        ["向いている場面", "試しながら書く学習、対話的な確認、短い処理。"],
        ["メリット", "書いたらすぐ動きを見やすく、学習の初期にも扱いやすい。"],
        ["注意点", "実行するまで見つからないエラーもあります。"],
      ],
    },
    error: {
      code: [
        "price = 120",
        "count = 3",
        "total = price * count",
        "print(\"合計は\", total, \"円\")",
        "print(message)",
      ],
      steps: [
        {
          title: "1行目を読む",
          body: "price に 120 を入れます。",
          line: 0,
          output: "",
          note: "最初の行は問題なく動きます。",
        },
        {
          title: "2行目を読む",
          body: "count に 3 を入れます。",
          line: 1,
          output: "",
          note: "まだエラーには到達していません。",
        },
        {
          title: "3行目を読む",
          body: "合計を計算します。",
          line: 2,
          output: "",
          note: "ここも問題なく動きます。",
        },
        {
          title: "4行目を読む",
          body: "結果を表示します。",
          line: 3,
          output: "合計は 360 円",
          note: "エラー行の前までは出力が出ています。",
        },
        {
          title: "5行目で止まる",
          body: "message という名前が未定義です。",
          line: 4,
          output: "合計は 360 円\nNameError: name 'message' is not defined",
          note: "インタプリタでは、その行に到達した時点で止まることがあります。",
          error: true,
        },
      ],
      concepts: [
        ["向いている場面", "小さく実行しながら確認したい場面。"],
        ["メリット", "途中までの結果を見て、原因を追いやすいことがあります。"],
        ["注意点", "後ろの行のミスは、そこまで実行しないと見えない場合があります。"],
      ],
    },
  },
  scripting: {
    title: "スクリプティング",
    panel: "tab-scripting",
    normal: {
      code: [
        "const files = [\"memo1.txt\", \"memo2.txt\", \"memo3.txt\"];",
        "",
        "for (const file of files) {",
        "  const newName = \"2026_\" + file;",
        "  rename(file, newName);",
        "}",
        "",
        "console.log(\"まとめて名前を変更しました\");",
      ],
      steps: [
        {
          title: "くり返す作業を集める",
          body: "何度も行うファイル名変更を、手順として書きます。",
          line: 0,
          output: "",
          note: "スクリプティングは、手軽な自動化によく使われます。",
        },
        {
          title: "対象を順番に処理する",
          body: "ファイルを1つずつ取り出します。",
          line: 2,
          output: "memo1.txt を確認",
          note: "同じ作業を人の代わりにくり返します。",
        },
        {
          title: "名前を変更する",
          body: "先頭に 2026_ を付けます。",
          line: 4,
          output: "memo1.txt -> 2026_memo1.txt\nmemo2.txt -> 2026_memo2.txt",
          note: "作業のルールを変えるだけで、たくさんの対象に対応できます。",
        },
        {
          title: "完了を知らせる",
          body: "処理が終わったことを表示します。",
          line: 7,
          output: "memo1.txt -> 2026_memo1.txt\nmemo2.txt -> 2026_memo2.txt\nmemo3.txt -> 2026_memo3.txt\nまとめて名前を変更しました",
          note: "短い手順で、面倒な作業を自動化できました。",
        },
      ],
      concepts: [
        ["向いている場面", "ファイル整理、集計、定期作業、Web操作の補助。"],
        ["メリット", "手作業のミスと時間を減らしやすい。"],
        ["注意点", "便利な反面、間違ったルールで大量に実行しないよう確認が必要です。"],
      ],
    },
    error: {
      code: [
        "const files = [\"memo1.txt\", \"memo2.txt\", \"memo3.txt\"];",
        "",
        "for (const file of files) {",
        "  const newName = \"2026_\" + file;",
        "  rename(file, newName);",
        "}",
        "",
        "console.log(\"まとめて名前を変更しました\");",
      ],
      steps: [
        {
          title: "くり返す作業を集める",
          body: "ファイル名変更の手順を準備します。",
          line: 0,
          output: "",
          note: "実行する前に、対象を確認することが大切です。",
        },
        {
          title: "1つ目は成功する",
          body: "memo1.txt の名前を変更します。",
          line: 4,
          output: "memo1.txt -> 2026_memo1.txt",
          note: "ここまでは問題なく進みます。",
        },
        {
          title: "2つ目で止まる",
          body: "同じ名前のファイルがすでにあり、変更できません。",
          line: 4,
          output: "memo1.txt -> 2026_memo1.txt\nFileExistsError: 2026_memo2.txt already exists",
          note: "スクリプトは便利ですが、まとめて動くため事前確認が大切です。",
          error: true,
        },
      ],
      concepts: [
        ["向いている場面", "同じ操作を何度も行う作業。"],
        ["メリット", "小さな命令で、多くの作業をまとめて進められます。"],
        ["注意点", "大量の変更をする前に、テスト用の少数データで確認します。"],
      ],
    },
  },
};

const quizItems = [
  {
    type: "choice",
    question: "コンパイラの説明として最も近いものはどれですか？",
    choices: [
      "実行する前に、コードを別の形へ翻訳する",
      "コードを必ず1行ずつ手で入力する",
      "Webページの見た目だけを整える",
    ],
    answer: 0,
    explanation: "コンパイラは、実行前にまとめて翻訳する方式として考えると理解しやすいです。",
  },
  {
    type: "choice",
    question: "インタプリタでエラーが見つかるタイミングとして、この教材で見たものはどれですか？",
    choices: [
      "その行に到達したときに止まることがある",
      "実行ファイルを配布したあとだけ見つかる",
      "エラーは絶対に起きない",
    ],
    answer: 0,
    explanation: "読みながら実行するので、途中まで出力してから止まる例を見ました。",
  },
  {
    type: "choice",
    question: "スクリプティングの説明として適切なものはどれですか？",
    choices: [
      "小さな作業やくり返し作業を自動化する使い方",
      "必ずC言語だけで書くこと",
      "コンピュータを使わずに手順を書くこと",
    ],
    answer: 0,
    explanation: "スクリプティングは、言語分類よりも作業自動化の使い方として理解します。",
  },
  {
    type: "order",
    question: "コンパイラ型の基本の流れを、正しい順に選んでください。",
    choices: ["実行", "ソースコード", "実行ファイル", "コンパイル"],
    answer: ["ソースコード", "コンパイル", "実行ファイル", "実行"],
    explanation: "ソースコードを書き、コンパイルして実行ファイルを作り、それを実行します。",
  },
  {
    type: "choice",
    question: "入門としての注意点として、正しいものはどれですか？",
    choices: [
      "実際の処理系では、コンパイルと解釈が組み合わさる場合もある",
      "すべての言語は完全に1種類だけに分けられる",
      "JavaScriptはファイル操作の自動化には絶対に使えない",
    ],
    answer: 0,
    explanation: "現実にはバイトコードやJITなど、方式が組み合わさることもあります。",
  },
];

const state = {
  currentStep: "intro",
  predictions: {},
  mode: "compiler",
  scenario: "normal",
  simIndex: 0,
  playTimer: null,
  quizIndex: 0,
  quizScore: 0,
  answeredQuestions: new Set(),
  orderSelection: [],
};

const progressBar = document.querySelector("#progressBar");
const stepButtons = document.querySelectorAll("[data-step-target]");
const screens = document.querySelectorAll(".screen");
const predictionGrid = document.querySelector("#predictionGrid");
const predictionSummary = document.querySelector("#predictionSummary");
const predictionNextButton = document.querySelector('[data-next="simulator"]');
const codeBlock = document.querySelector("#codeBlock");
const processTrack = document.querySelector("#processTrack");
const outputBox = document.querySelector("#outputBox");
const noteBox = document.querySelector("#noteBox");
const conceptCards = document.querySelector("#conceptCards");
const simPanel = document.querySelector("#simPanel");
const quizCard = document.querySelector("#quizCard");
const quizCounter = document.querySelector("#quizCounter");
const quizScore = document.querySelector("#quizScore");
const resultPanel = document.querySelector("#resultPanel");
const resultText = document.querySelector("#resultText");
const playButton = document.querySelector("#playSim");

function setScreen(screenId) {
  state.currentStep = screenId;
  screens.forEach((screen) => {
    screen.classList.toggle("is-active", screen.id === screenId);
  });
  stepButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.stepTarget === screenId);
  });
  const index = steps.indexOf(screenId);
  progressBar.style.width = `${((index + 1) / steps.length) * 100}%`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderPredictions() {
  predictionGrid.innerHTML = predictionItems
    .map((item) => {
      const selected = state.predictions[item.id];
      const isDone = Boolean(selected);
      const buttons = predictionChoices
        .map((choice) => {
          const className =
            selected === choice
              ? choice === item.answer
                ? "choice-button is-correct"
                : "choice-button is-wrong"
              : "choice-button";
          return `<button class="${className}" type="button" data-predict-id="${item.id}" data-choice="${choice}" ${
            isDone ? "disabled" : ""
          }>${choice}</button>`;
        })
        .join("");
      const feedback = selected
        ? selected === item.answer
          ? `正解: ${item.explanation}`
          : `答え: ${item.answer}。${item.explanation}`
        : "";
      return `
        <article class="prediction-card">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <div class="choice-stack">${buttons}</div>
          <p class="feedback">${feedback}</p>
        </article>
      `;
    })
    .join("");

  const completed = Object.keys(state.predictions).length;
  predictionSummary.textContent =
    completed === predictionItems.length
      ? "準備完了です。次は、実際に処理の流れを見比べます。"
      : `${predictionItems.length}問中 ${completed}問を選択しました。`;
  predictionSummary.classList.toggle("is-complete", completed === predictionItems.length);
  predictionNextButton.disabled = completed !== predictionItems.length;
}

function getCurrentScenario() {
  return simulatorData[state.mode][state.scenario];
}

function stopPlayback() {
  if (state.playTimer) {
    window.clearInterval(state.playTimer);
    state.playTimer = null;
  }
  playButton.textContent = "再生";
}

function resetSimulator() {
  stopPlayback();
  state.simIndex = 0;
  renderSimulator();
}

function renderCode(lines, activeLine, hasError) {
  codeBlock.innerHTML = lines
    .map((line, index) => {
      const classes = ["code-line"];
      if (index === activeLine) {
        classes.push(hasError ? "is-error" : "is-active");
      }
      return `<span class="${classes.join(" ")}">${escapeHtml(line || " ")}</span>`;
    })
    .join("");
}

function renderProcess(currentScenario, currentStep) {
  processTrack.innerHTML = currentScenario.steps
    .map((step, index) => {
      const classes = ["process-step"];
      if (index < state.simIndex) {
        classes.push("is-complete");
      }
      if (index === state.simIndex) {
        classes.push(step.error ? "is-error" : "is-active");
      }
      return `
        <div class="${classes.join(" ")}">
          <span class="process-index">${index + 1}</span>
          <div>
            <strong>${step.title}</strong>
            <p>${step.body}</p>
          </div>
        </div>
      `;
    })
    .join("");

  outputBox.textContent = currentStep.output || "まだ出力はありません";
  noteBox.textContent = currentStep.note;
}

function renderConcepts(currentScenario) {
  conceptCards.innerHTML = currentScenario.concepts
    .map(
      ([title, body]) => `
        <article class="concept-card">
          <strong>${title}</strong>
          <p>${body}</p>
        </article>
      `
    )
    .join("");
}

function renderSimulator() {
  const currentScenario = getCurrentScenario();
  const currentStep = currentScenario.steps[state.simIndex];
  const modeInfo = simulatorData[state.mode];
  simPanel.setAttribute("aria-labelledby", modeInfo.panel);
  renderCode(currentScenario.code, currentStep.line, Boolean(currentStep.error));
  renderProcess(currentScenario, currentStep);
  renderConcepts(currentScenario);
}

function advanceSimulator() {
  const currentScenario = getCurrentScenario();
  if (state.simIndex >= currentScenario.steps.length - 1) {
    stopPlayback();
    return;
  }
  state.simIndex += 1;
  renderSimulator();
}

function playSimulator() {
  if (state.playTimer) {
    stopPlayback();
    return;
  }
  playButton.textContent = "停止";
  advanceSimulator();
  state.playTimer = window.setInterval(() => {
    const currentScenario = getCurrentScenario();
    if (state.simIndex >= currentScenario.steps.length - 1) {
      stopPlayback();
      return;
    }
    advanceSimulator();
  }, 1400);
}

function setMode(mode) {
  state.mode = mode;
  resetSimulator();
  document.querySelectorAll("[data-mode]").forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });
}

function setScenario(scenario) {
  state.scenario = scenario;
  resetSimulator();
  document.querySelectorAll("[data-scenario]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.scenario === scenario);
  });
}

function renderQuiz() {
  const item = quizItems[state.quizIndex];
  resultPanel.hidden = true;
  quizCounter.textContent = `${state.quizIndex + 1} / ${quizItems.length}`;
  quizScore.textContent = `正解 ${state.quizScore}`;

  if (item.type === "order") {
    renderOrderQuiz(item);
    return;
  }

  quizCard.innerHTML = `
    <h3>${item.question}</h3>
    <div class="quiz-options">
      ${item.choices
        .map(
          (choice, index) =>
            `<button class="quiz-option" type="button" data-quiz-choice="${index}">${choice}</button>`
        )
        .join("")}
    </div>
    <p class="quiz-feedback" id="quizFeedback"></p>
    <div class="quiz-actions">
      <button class="primary-button" type="button" id="nextQuiz" hidden>次へ</button>
    </div>
  `;
}

function renderOrderQuiz(item) {
  state.orderSelection = [];
  quizCard.innerHTML = `
    <h3>${item.question}</h3>
    <div class="selected-order" id="selectedOrder" aria-label="選んだ順番">
      <span class="visual-note">ここに選んだ順番が表示されます。</span>
    </div>
    <div class="order-options">
      ${item.choices
        .map((choice) => `<button class="order-option" type="button" data-order-choice="${choice}">${choice}</button>`)
        .join("")}
    </div>
    <p class="quiz-feedback" id="quizFeedback"></p>
    <div class="quiz-actions">
      <button class="secondary-button" type="button" id="clearOrder">選び直す</button>
      <button class="primary-button" type="button" id="checkOrder">答え合わせ</button>
      <button class="primary-button" type="button" id="nextQuiz" hidden>次へ</button>
    </div>
  `;
}

function answerChoice(choiceIndex) {
  const item = quizItems[state.quizIndex];
  const buttons = document.querySelectorAll("[data-quiz-choice]");
  const feedback = document.querySelector("#quizFeedback");
  const nextButton = document.querySelector("#nextQuiz");
  const correct = choiceIndex === item.answer;

  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.answer) {
      button.classList.add("is-correct");
    } else if (index === choiceIndex) {
      button.classList.add("is-wrong");
    }
  });

  if (correct && !state.answeredQuestions.has(state.quizIndex)) {
    state.quizScore += 1;
    state.answeredQuestions.add(state.quizIndex);
  }

  feedback.textContent = `${correct ? "正解です。" : "ここは確認ポイントです。"} ${item.explanation}`;
  feedback.classList.toggle("is-correct", correct);
  feedback.classList.toggle("is-wrong", !correct);
  nextButton.hidden = false;
  quizScore.textContent = `正解 ${state.quizScore}`;
}

function updateOrderSelection() {
  const holder = document.querySelector("#selectedOrder");
  if (state.orderSelection.length === 0) {
    holder.innerHTML = '<span class="visual-note">ここに選んだ順番が表示されます。</span>';
    return;
  }
  holder.innerHTML = state.orderSelection
    .map((value, index) => `<span class="selected-order-item">${index + 1}. ${value}</span>`)
    .join("");
}

function checkOrder() {
  const item = quizItems[state.quizIndex];
  const feedback = document.querySelector("#quizFeedback");
  const nextButton = document.querySelector("#nextQuiz");
  if (state.orderSelection.length < item.answer.length) {
    feedback.textContent = "4つすべて選んでから答え合わせしましょう。";
    feedback.classList.add("is-wrong");
    feedback.classList.remove("is-correct");
    return;
  }

  const correct =
    state.orderSelection.length === item.answer.length &&
    state.orderSelection.every((value, index) => value === item.answer[index]);

  document.querySelectorAll("[data-order-choice]").forEach((button) => {
    button.disabled = true;
    if (item.answer.includes(button.dataset.orderChoice)) {
      button.classList.add(correct ? "is-correct" : "is-wrong");
    }
  });

  if (correct && !state.answeredQuestions.has(state.quizIndex)) {
    state.quizScore += 1;
    state.answeredQuestions.add(state.quizIndex);
  }

  feedback.textContent = `${correct ? "正解です。" : "順番を確認しましょう。"} ${item.explanation}`;
  feedback.classList.toggle("is-correct", correct);
  feedback.classList.toggle("is-wrong", !correct);
  nextButton.hidden = false;
  document.querySelector("#checkOrder").hidden = true;
  document.querySelector("#clearOrder").hidden = true;
  quizScore.textContent = `正解 ${state.quizScore}`;
}

function nextQuiz() {
  if (state.quizIndex >= quizItems.length - 1) {
    showResult();
    return;
  }
  state.quizIndex += 1;
  renderQuiz();
}

function showResult() {
  quizCard.innerHTML = `
    <h3>クイズ完了</h3>
    <p>下の結果で、3つの違いをもう一度整理しましょう。</p>
  `;
  quizCounter.textContent = `${quizItems.length} / ${quizItems.length}`;
  quizScore.textContent = `正解 ${state.quizScore}`;
  resultText.textContent = `5問中 ${state.quizScore}問正解です。${
    state.quizScore >= 4
      ? "実行方式の違いをかなりつかめています。"
      : "もう一度シミュレータを見て、止まるタイミングを確認しましょう。"
  }`;
  resultPanel.hidden = false;
}

function restartQuiz() {
  state.quizIndex = 0;
  state.quizScore = 0;
  state.answeredQuestions = new Set();
  state.orderSelection = [];
  renderQuiz();
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) {
    return;
  }

  if (target.dataset.stepTarget) {
    setScreen(target.dataset.stepTarget);
  }

  if (target.dataset.next) {
    setScreen(target.dataset.next);
  }

  if (target.dataset.prev) {
    setScreen(target.dataset.prev);
  }

  if (target.dataset.predictId) {
    state.predictions[target.dataset.predictId] = target.dataset.choice;
    renderPredictions();
  }

  if (target.dataset.mode) {
    setMode(target.dataset.mode);
  }

  if (target.dataset.scenario) {
    setScenario(target.dataset.scenario);
  }

  if (target.id === "resetSim") {
    resetSimulator();
  }

  if (target.id === "stepSim") {
    advanceSimulator();
  }

  if (target.id === "playSim") {
    playSimulator();
  }

  if (target.dataset.quizChoice) {
    answerChoice(Number(target.dataset.quizChoice));
  }

  if (target.dataset.orderChoice) {
    const value = target.dataset.orderChoice;
    if (!state.orderSelection.includes(value)) {
      state.orderSelection.push(value);
      target.disabled = true;
      updateOrderSelection();
    }
  }

  if (target.id === "clearOrder") {
    state.orderSelection = [];
    document.querySelectorAll("[data-order-choice]").forEach((button) => {
      button.disabled = false;
    });
    updateOrderSelection();
  }

  if (target.id === "checkOrder") {
    checkOrder();
  }

  if (target.id === "nextQuiz") {
    nextQuiz();
  }

  if (target.id === "restartQuiz") {
    restartQuiz();
  }
});

renderPredictions();
renderSimulator();
renderQuiz();
