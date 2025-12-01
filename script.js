$(function(){

  const wordSets = {
    beginner: [
      {eng:"hello", ua:"привіт"},
      {eng:"cat", ua:"кіт"},
      {eng:"dog", ua:"собака"},
      {eng:"sun", ua:"сонце"},
      {eng:"apple", ua:"яблуко"},
      {eng:"book", ua:"книга"},
      {eng:"water", ua:"вода"},
      {eng:"school", ua:"школа"}
    ],
    medium: [
      {eng:"future", ua:"майбутнє"},
      {eng:"family", ua:"сім'я"},
      {eng:"important", ua:"важливий"},
      {eng:"country", ua:"країна"},
      {eng:"answer", ua:"відповідь"},
      {eng:"beautiful", ua:"гарний"},
      {eng:"language", ua:"мова"},
      {eng:"problem", ua:"проблема"}
    ],
    hard: [
      {eng:"responsibility", ua:"відповідальність"},
      {eng:"communication", ua:"спілкування"},
      {eng:"development", ua:"розвиток"},
      {eng:"experience", ua:"досвід"},
      {eng:"environment", ua:"довкілля"},
      {eng:"improvement", ua:"покращення"},
      {eng:"motivation", ua:"мотивація"},
      {eng:"relationship", ua:"стосунки"}
    ]
  };

  let pool = [];
  let index = 0;
  let correct = 0;
  let incorrect = 0;
  let answered = [];

  const $wordText = $("#wordText");
  const $translationInput = $("#translationInput");
  const $currentStep = $("#currentStep");
  const $totalSteps = $("#totalSteps");
  const $correctCount = $("#correctCount");
  const $incorrectCount = $("#incorrectCount");
  const $prevBtn = $("#prevBtn");
  const $nextBtn = $("#nextBtn");
  const $checkBtn = $("#checkBtn");
  const $card = $("#wordCard");

  function shuffle(arr){
    for(let i = arr.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function loadLevel(level){
    pool = shuffle([...wordSets[level]]);
    index = 0;
    correct = 0;
    incorrect = 0;
    answered = new Array(pool.length).fill(false);
    $totalSteps.text(pool.length);
    updateUI();
  }

  function updateUI(){
    const word = pool[index];
    $wordText.text(word.eng);
    $currentStep.text(index + 1);
    $correctCount.text(correct);
    $incorrectCount.text(incorrect);
    $translationInput.val("");
    $prevBtn.prop("disabled", index === 0);
    $nextBtn.prop("disabled", index === pool.length - 1);
  }

  function checkAnswer(){
    const user = $translationInput.val().trim().toLowerCase();
    if(user === ""){
      flash("Введіть переклад", false);
      return;
    }
    const right = pool[index].ua.toLowerCase();
    if(user === right){
      if(!answered[index]){
        answered[index] = true;
        correct++;
      }
      flash("Правильно!", true);
    } else {
      if(!answered[index]){
        answered[index] = true;
        incorrect++;
      }
      flash("Правильний: " + right, false);
    }
    if(correct + incorrect >= pool.length){
      showModal();
    } else {
      setTimeout(()=>{
        if(index < pool.length - 1){
          index++;
          updateUI();
        }
      },550);
    }
  }

  function flash(text, ok){
    const prev = $wordText.text();
    $wordText.text(text);
    $card.css("transform","translateY(-4px)");
    $card.css("box-shadow",
      ok ? "0 12px 24px rgba(16,185,129,0.25)"
         : "0 12px 24px rgba(239,68,68,0.25)"
    );
    setTimeout(()=>{
      $wordText.text(prev);
      $card.css("transform","");
      $card.css("box-shadow","");
    },500);
  }

  function showModal(){
    $("#modalText").html(`
      Вірно: <strong>${correct}</strong><br>
      Невірно: <strong>${incorrect}</strong><br>
      Усього слів: <strong>${pool.length}</strong>
    `);
    $("#resultModal").attr("aria-hidden","false");
  }

  $("#closeModalBtn").on("click",()=> $("#resultModal").attr("aria-hidden","true"));

  $("#restartBtn").on("click",()=>{
    const lvl = $("input[name='level']:checked").val();
    loadLevel(lvl);
    $("#resultModal").attr("aria-hidden","true");
  });

  $checkBtn.on("click", checkAnswer);
  $card.on("click", checkAnswer);

  $translationInput.on("keydown", e=>{
    if(e.key==="Enter") checkAnswer();
  });

  $prevBtn.on("click",()=>{
    if(index > 0){
      index--;
      updateUI();
    }
  });

  $nextBtn.on("click",()=>{
    if(index < pool.length - 1){
      index++;
      updateUI();
    }
  });

  $("input[name='level']").on("change", function(){
    loadLevel($(this).val());
  });

  loadLevel("beginner");
  $translationInput.focus();

});