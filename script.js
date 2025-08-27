const form =  document.querySelector('form');
const contentDiv =  document.querySelector('.contentDiv');

form.addEventListener('submit', (e)=>{
e.preventDefault();
const word = form.elements[0].value;
if (form.elements[0].value === ""){
contentDiv.innerHTML = `<h2 class = "text-red-400">"Nothing Entered by User"</h2>`
return;
}
getwordinfo(word);

});

const getwordinfo = async (word)=>{
  const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
const data = await response.json();
let definitions = data[0].meanings[0].definitions[0];
contentDiv.innerHTML = `<h2><strong>Word: </strong>${data[0].word}</h2>
<p><strong>Part of speech: </strong>${data[0].partOfSpeech}</p>
<p class = "text-lime-500"><strong>Meaning: </strong>${definitions.definition === undefined ? "Not Found" : definitions.definition }</p>
<p><strong>Synonyms: </strong>${data[0].meanings[0].synonyms}</p>
<p><strong>Example: </strong>${definitions.example === undefined ? "Not Found" : definitions.example}</p>

`;

console.log(data);
}
