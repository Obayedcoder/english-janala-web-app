const loadLessons =()=>{
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then((res)=>res.json())
    .then((json)=>displayLessons(json.data))
}
const displayLessons=(lessons)=>{
    const buttonContainer = document.getElementById("button-container");
    buttonContainer.innerHTML = '';
    for(const lesson of lessons){
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
        <button id="lesson-btn-${lesson.level_no}" onclick="loadWordCard(${lesson.level_no})" class="lessonBtn btn border-1 border-violet-700 max-w-[120px] text-[11px] text-violet-700 font-extrabold px-3 m-1 "><img src="./assets/fa-book-open.png" alt="">Lesson-${lesson.level_no}</button>
        `;
        buttonContainer.appendChild(btnDiv);
    }

}
loadLessons();

const removeActive=()=>{
    const lessonBtns = document.querySelectorAll(".lessonBtn");
    lessonBtns.forEach((btn)=>btn.classList.remove("active-class"))
}

const loadWordCard = (id)=>{
    manageLoading(true);
    // show card function
    const url =`https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
    .then((res)=>res.json())
    .then((json)=>{
        removeActive(); //remove active class
        const clickBtn = document.getElementById(`lesson-btn-${id}`)
        clickBtn.classList.add('active-class')
        clickBtn.classList.remove()
        displayCard(json.data)

    });
 

}

const loadWordDetail=async(id)=>{
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    const res = await fetch(url);
    const details = await res.json();
    displayWordDetails(details.data)   
}

const displayWordDetails=(words)=>{
    const detailsContainer = document.getElementById("detailsContainer");
    detailsContainer.innerHTML = `
       <div class="space-y-3">
        <h2 class="font-bold text-2xl">${words.word?words.word:"Words not found"} (     :${words.pronunciation?words.pronunciation:"Pronunciation not found"})</h2>
        <p class="font-semibold">Meaning</p>
        <p class="font-semibold">${words.meaning?words.meaning:"Meaning not found"}</p>
        <p class="font-semibold">Example</p>
        <p>${words.sentence?words.sentence:"sentence Not Found"}</p>
        <p class="font-semibold ">সমার্থক শব্দ গুলো</p>
        <div class="mt-5">
            ${manageSynonyms(words.synonyms)}

        </div>
    </div>
    `
    document.getElementById('word_modal').showModal();
}

const displayCard = (words)=>{
    
    const cardContainer = document.getElementById("lesson-card-container");
    cardContainer.innerHTML = '';
    if (!words || words.length === 0) {
        
        cardContainer.innerHTML = `
            <div class="text-center text-red-500 font-bold p-5 md:col-span-9">
                <p>⚠️Sorry for inconvenience! Lesson will be available soon! </p>
                
            </div>
        `;
        manageLoading(false);
        return;
    }
    

    for(const word of words){
        const lessonCard = document.createElement("div");
        lessonCard.innerHTML = `
         <div class="lesson-card bg-white rounded-xl p-5 md:grid md:col-span-4">
            <div class="words text-center">
                <p class="font-bold mb-1">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</p>
                <p class="text-[12px] font-bold mb-3">Meaning /Pronounciation</p>
                <p class="font-semibold">${word.meaning?word.meaning:"অর্থ পাওয়া যায়নি"}/ ${word.pronunciation?word.pronunciation:"উচ্চারন পাওয়া যায়নি"}</p>
            </div>
               
            <div  class="flex justify-between mt-10">
                 <div onclick="loadWordDetail(${word.id})" class="info bg-[#92d4ec62] max-w-10 p-1 rounded-lg cursor-pointer">
                    <i  class="fa-solid fa-circle-info"></i>
                </div>
               <div onclick="pronounceWord('${word.word}','en-EN')" class="audio bg-[#92d4ec62] max-w-10 p-1 rounded-lg cursor-pointer">
                 <i class="fa-solid fa-volume-low"></i>
               </div>
            </div>
        </div>
        `;
        cardContainer.appendChild(lessonCard);
    };
    manageLoading(false);
}


// spinner loading function

const manageLoading =(status)=>{
    if(status==true){
        document.getElementById("loader").classList.remove("hidden")
       
        document.getElementById("lesson-card-container").classList.add("hidden")
    }
    else{
        document.getElementById("lesson-card-container").classList.remove("hidden");

        document.getElementById("loader").classList.add("hidden")
    }
};

// senonyms function

const manageSynonyms=(arr)=>{
    return arr.map((el)=>` <span class="bg-sky-50 p-2 rounded-lg">${el}</span>`).join(" ");
}


// audio function

// function pronounceWord(word) { const utterance = new SpeechSynthesisUtterance(word); utterance.lang = "en-EN"; 
//      window.speechSynthesis.speak(utterance); 
//     };


    function pronounceWord(word, meaning, pronunciation, lang = "en-EN") {
        
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = lang; // কোন ভাষায় পড়বে সেটা সেট করা
  window.speechSynthesis.speak(utterance);
}