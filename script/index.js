



const loadLessons = ()=>{
    const url = "https://openapi.programming-hero.com/api/levels/all";

    fetch(url)
      .then((res) => res.json())
      .then((json) => displayLessons(json.data));
}
 
const removeActive = ()=> {
   const lessonBtn = document.querySelectorAll(".lesson-btn");
    lessonBtn.forEach(btn=>{
        btn.classList.remove('active')
    })
}

const loadWords = (id)=> {
  loading(true)
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        removeActive()
        const lessonBtn = document.getElementById(`lesson-btn-${id}`);
        lessonBtn.classList.add('active')
        displayWords(data.data)
      });

 

 
}
 
const displayWords = (words) => {
    const wordsContainer = document.getElementById("words-container");
    wordsContainer.innerHTML = '';
  
    if(words.length === 0){
        const warning = document.createElement('div')
        warning.innerHTML = `
        <div class="space-y-5 mx-auto">
         <img class="mx-auto" src="./assets/alert-error.png" alt="">
      <p class="text-[#79716B] font-bangla text-center">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
      <p class="font-bangla font-medium text-3xl text-center">নেক্সট Lesson এ যান</p>
    </div>`;
    warning.classList.add("col-span-3");  
    wordsContainer.appendChild(warning)
loading(false)
    return
    }
  
    for(let word of words){
       const cardDiv = document.createElement('div')
       cardDiv.innerHTML = `
        <div class="bg-white text-center space-y-4 p-9 rounded-md shadow-sm h-full">
        <p class="text-2xl font-bold">${
          word.word ? word.word : "শব্দ পাওয়া যায়নি"
        }</p>
        <p class="text-xl font-medium">Meaning / Pronounciation</p>
        <p class="text-2xl font-semibold font-bangla">"${
          word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"
        } / ${
         word.pronunciation ? word.pronunciation : "Pronunciation পাওয়া যায়নি"
       }"</p>
        <div class="flex justify-between items-center mt-10">
          <button onclick = "loadDetails(${
            word.id
          })" class="btn"><i class="fa-solid fa-circle-info"></i></button>
          <button onclick="pronounceWord('${word.word}')" class="btn"><i class="fa-solid fa-volume-low"></i></button>
        </div>
      </div>`; 
      wordsContainer.appendChild(cardDiv)
      
    }
    loading(false)
}

const displayLessons = (lessons)=>{
    const levelContainer = document.getElementById("level-container");
     levelContainer.innerHTML = "";
 
    for(let lesson of lessons){
       
        const btnDiv = document.createElement('div')
        btnDiv.innerHTML = `
        <button id="lesson-btn-${lesson.level_no}" onclick="loadWords(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn"><i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}</button>`;
        levelContainer.appendChild(btnDiv)
       
    }
}
const detailsParent = document.getElementById("details-parent");
const loadDetails = (wordId) => {
 const url = `https://openapi.programming-hero.com/api/word/${wordId}`

 fetch(url)
   .then((res) => res.json())
   .then((details) => displayDetails(details.data));
} 

const displayDetails = (worDetails)=>{
my_modal_5.showModal();
detailsParent.innerHTML = `<div class="space-y-2">
  <p class="text-3xl font-semibold">${
    worDetails.word
  } (<i class="fa-solid fa-microphone-lines"></i> :${
  worDetails.pronunciation
})</p>
</div>
<div class="space-y-2">
  <p class="font-semibold text-xl">Meaning</p>
  <p class="font-bangla text-xl">${worDetails.meaning}</p>
</div>
<div class="space-y-2">
   <p class="font-semibold text-xl">Example</p>
  <p class="font-bangla text-xl">${worDetails.sentence}.</p>
</div>
<div class="space-y-2">
  <p class="font-bangla text-xl font-semibold">সমার্থক শব্দগুলো</p>
  <div>${synonymFunc(worDetails.synonyms)}
  </div>
</div>`;

}

const synonymFunc = (arr) => {
  const element = arr.map((ele) => `<span class="btn">${ele}</span>`);
  console.log(element);
  return element.join(" ");
};
const loading = (status) => {
  const loadingContainer = document.getElementById("loading");
  const wordParent = document.getElementById("words-container");
  if (status == true) {
    loadingContainer.classList.remove('hidden')
    wordParent.classList.add("hidden");
    console.log(status)
  } else {
    loadingContainer.classList.add("hidden");
   wordParent.classList.remove("hidden");
    console.log(status,"else");
  }
};

loadLessons()

document.getElementById("search-btn").addEventListener('click',function(){
  const input = document.getElementById("input");
  const inputValue = input.value.trim().toLowerCase()
  
    const url = 'https://openapi.programming-hero.com/api/words/all'
    fetch(url)
    .then(res=> res.json())
    .then(data=> {
      const allWords = data.data
      
      const filter = allWords.filter(words=> words.word.toLowerCase().includes(inputValue))
      displayWords(filter)
    })
  
})
 function pronounceWord(word) {
   const utterance = new SpeechSynthesisUtterance(word);
   utterance.lang = "en-EN";
   window.speechSynthesis.speak(utterance);
 }