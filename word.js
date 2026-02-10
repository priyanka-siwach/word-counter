let input = document.getElementById("input")
let upper = document.getElementById("uppercase")
let lower = document.getElementById("lowercase")
let digit = document.getElementById("digits")
let space = document.getElementById("spaces")
let wordchar = document.getElementById("words")
let specialcar = document.getElementById("special")
let btn = document.getElementById("btn")
btn.addEventListener("click", () => {
  let text = input.value;
  let upperCase = 0;
  let lowerCase = 0;
  let digits = 0;
  let spaces = 0;
  let words = 0;
  let special=0;
                  
  for (let i = 0; i < text.length; i++) {
    let char = text[i]
    if (char >= 'A' && char <= 'Z') {
      upperCase++
   
    }
    else if (char >= 'a' && char <= 'z') {
     lowerCase++
  
    }
    else if (char >= '0' && char <= '9') {
      digits++
    }
    else if (char === ' ') {
      spaces++
      words++ +1
    }
    else{
      special++
    }
  }
  upper.innerText = upperCase;
  lower.innerText = lowerCase;
  digit.innerText = digits;
  space.innerText = spaces;
  wordchar.innerText=words;
  specialcar.innerText=special;  
})





