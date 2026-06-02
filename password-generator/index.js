const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let generateBtnEl=document.getElementById("generate-btn");
let passwordFieldOneEL=document.getElementById("password-one");
let passwordFieldTwoEL=document.getElementById("password-two");


function getRandomValue() {
    return Math.floor(Math.random() * characters.length)
}

function generateRandomPassword(){
    let password=""
    
    for(let i=0;i<15;i++)
    {
        password += characters[getRandomValue()] 
    }
    
    return password;
}

generateBtnEl.addEventListener("click", function(e){
    passwordFieldOneEL.textContent = generateRandomPassword()
    passwordFieldTwoEL.textContent = generateRandomPassword()
})
