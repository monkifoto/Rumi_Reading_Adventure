// All speech uses the single controller loaded by voice12.js.
function voice(text){if(s.voice)playSpeech10(text)}
function speakWord(word){playSpeech10(word);log('word help',word)}
function tone(){}
const oldSpell10=spelling9;spelling9=function(){oldSpell10();document.querySelectorAll('[data-letter]').forEach(b=>b.addEventListener('click',()=>{if(!b.disabled)playSpeech10(b.textContent,true);},true));};
const oldQuiz10=quiz;quiz=function(kind){oldQuiz10(kind);if(kind==='phonics'){document.querySelectorAll('.answer').forEach(b=>{const hear=document.createElement('button');hear.textContent='🔊';hear.setAttribute('aria-label','Hear sound '+b.dataset.value);hear.onclick=()=>playSpeech10(b.dataset.value,true);b.after(hear);});}};
