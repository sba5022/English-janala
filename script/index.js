function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-EN"; // English
    window.speechSynthesis.speak(utterance);
}

const createElements = (arr) => {
    const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
    return (htmlElements.join(" "));
};
const manageSpinner = (status) => {
    if (status === true) {
        document.getElementById('spinner').classList.remove('hidden');
        document.getElementById('word-container').classList.add('hidden');
    }
    else {

        document.getElementById('word-container').classList.remove('hidden');
        document.getElementById('spinner').classList.add('hidden');
    }
};


const loadLessons = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((res) => res.json())
        .then((json) => displayLesson(json.data))
}
const removeActive = () => {
    const lessonButtons = document.querySelectorAll('.lesson-btn');
    //     console.log(lessonButtons);
    lessonButtons.forEach((btn) => btn.classList.remove('active'));
}
const loadWordDetail = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    // console.log(url);
    const res = await fetch(url);
    const details = await res.json();
    console.log(details);
    displayWordDetail(details.data);
}
const displayWordDetail = (word) => {
    console.log(word);
    const detailsBox = document.getElementById('details-container');
    detailsBox.innerHTML = `  <div class="">
                    <h2 class="text-2xl font-bold">${word.word} ( <i class="fa-solid fa-microphone-lines"></i> :${word.pronunciation})</h2>
                </div>

                <div class="">
                    <h2 class="text-xl ">meaning</h2>
                    <p>${word.meaning}</p>
                </div>
                <div class="">
                    <h2 class="text-xl ">example</h2>
                    <p>${word.sentence}</p>
                </div>
                <div class="">
                    <h2 class="text-2xl font-bold">সমার্থক শব্দ গুলো</h2>
                    <div class="">${createElements(word.synonyms)}</div>
                    </div>
                </div>
                <div class="modal-action">
                    <form method="dialog">
                        <!-- if there is a button in form, it will close the modal -->
                        <button class="btn">Close</button>
                    </form>
                </div>`;
    document.getElementById('my_modal_5').showModal();
};
const loadLevelWord = (id) => {
    manageSpinner(true);
    // console.log(id);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    // console.log(url);
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            removeActive();
            const clickBtn = document.getElementById(`lesson-btn-${id}`);

            clickBtn.classList.add("active");
            console.log(clickBtn);
            displayLevelWord(data.data);
        });
};
const displayLevelWord = (words) => {
    const wordContainer = document.getElementById('word-container');
    // console.log(words);
    wordContainer.innerHTML = "";

    if (words.length === 0) {
        wordContainer.innerHTML = `
         <div class="text-center  col-span-full rounded py-10 space-y-4 font-bangla">
         <img src="./assets/alert-error.png" class='mx-auto'>
            <p class=" text-xl font-medium text-gray-500">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="text-2xl">নেক্সট Lesson এ যান</h2>
        </div>`;
        manageSpinner(false);
        return;
    }
    words.forEach(word => {
        console.log(word);
        const card = document.createElement('div');
        card.innerHTML = `
        <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">

            <h2 class="font-bold text-2xl">${word.word ? word.word : "কোন শব্দ পাইনি।"}</h2>
            <p class="">Meaning /Pronounciation</p>
            <div class="font-medium text-2xl font-bangla">${word.meaning ? word.meaning : "কোন অর্থ পাইনি।"} / ${word.pronunciation ? word.pronunciation : "কোন উচ্চারণ পাইনি।"} </div>
            <div class="flex justify-between text-center">
                <button onclick="loadWordDetail(${word.id})" class="btn bg-[#82C1FC20] hover:bg-[#82C1FC80]"><i class="fa-solid fa-circle-info"></i></button>
                <button onClick="pronounceWord('${word.word}')" class="btn bg-[#82C1FC20] hover:bg-[#82C1FC80]"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
        `;
        wordContainer.append(card);

    })
    manageSpinner(false);
};



const displayLesson = (lessons) => {
    console.log(lessons);
    // 1.get the container nd empty
    const levelContainer = document.getElementById('level-container');
    levelContainer.innerHTML = "";
    // 2. get into every lessons
    for (let lesson of lessons) {
        // 3.create element 
        const btnDiv = document.createElement('div');
        btnDiv.innerHTML = `
        <button id='lesson-btn-${lesson.level_no}' onClick='loadLevelWord(${lesson.level_no})'  class="btn btn-outline btn-primary lesson-btn">
        <i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}</button>
        `;
        // 4.append the container
        levelContainer.append(btnDiv);
    }
};
loadLessons();

document.getElementById('btn-search').addEventListener('click', () => {
    removeActive();
    const input = document.getElementById('input-search');
    const searchValue = input.value.trim().toLowerCase();
    console.log(searchValue);
    fetch('https://openapi.programming-hero.com/api/words/all')
        .then(res => res.json())
        .then(data => {
            const allWords = data.data;
            console.log(allWords);
            const filterWords = allWords.filter(word => word.word.toLowerCase().includes(searchValue));
            // console.log(filterWords);
            displayLevelWord(filterWords);
        });
})