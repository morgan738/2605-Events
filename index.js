const button = document.querySelector("#clickable");
const div = document.querySelector("div");

div.addEventListener("click", () => {
  console.log("hello world");
});

//this is the state
const fourOrMoreWord = [];
const lessThanFourWord = [];

//const submitButton = document.querySelector("#submitButton");
const coolForm = document.querySelector("#coolForm");
const fourOrMore = document.querySelector(".fourOrMore");
const lessThanFour = document.querySelector(".lessThanFour");

function render() {
  const moreFour = fourOrMoreWord.map((word) => {
    return `<li>${word}</li>`;
  });
  fourOrMore.innerHTML = moreFour.join("");

  const lessFour = lessThanFourWord.map((word) => {
    return `<li>${word}</li>`;
  });
  lessThanFour.innerHTML = lessFour.join("");
}

coolForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(coolForm);
  const word = data.get("word");
  console.log(word);
  /* words.push(word);
  console.log("list of words --> " + words); */
  if (word.length >= 4) {
    fourOrMoreWord.push(word);
  } else {
    lessThanFourWord.push(word);
  }
  console.log("fourMore --> " + fourOrMoreWord);
  console.log("lessFour --> " + lessThanFourWord);
  render();
});

const darkModeCheck = document.querySelector(".darkMode");
darkModeCheck.addEventListener("click", (event) => {
  const darkModeOn = darkModeCheck.checked;
  const body = document.querySelector("body");
  if (darkModeOn) {
    body.classList.add("darkMode");
    body.classList.remove("lightMode");
  } else {
    body.classList.add("lightMode");
    body.classList.remove("darkMode");
  }
});
