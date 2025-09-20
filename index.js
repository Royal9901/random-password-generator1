const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

function genPassword(length = 17) {
  const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
  const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numberChars = '0123456789';
  const symbolChars = '~`!@#$%^&*()_-+=[]{},|:;<>.?/';

    const allChars = lowercaseChars + uppercaseChars + numberChars + symbolChars;

  
  

  // Generate first password
  let password1 = "";
  password1 += lowercaseChars.charAt(Math.floor(Math.random() * lowercaseChars.length));
  password1 += uppercaseChars.charAt(Math.floor(Math.random() * uppercaseChars.length));
  password1 += numberChars.charAt(Math.floor(Math.random() * numberChars.length));
  password1 += symbolChars.charAt(Math.floor(Math.random() * symbolChars.length));

  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * characters.length);
    password1 += allChars[randomIndex];
  }

  // Generate second password
  let password2 = "";
  password2 += lowercaseChars.charAt(Math.floor(Math.random() * lowercaseChars.length));
  password2 += uppercaseChars.charAt(Math.floor(Math.random() * uppercaseChars.length));
  password2 += numberChars.charAt(Math.floor(Math.random() * numberChars.length));
  password2 += symbolChars.charAt(Math.floor(Math.random() * symbolChars.length));

  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * characters.length);
    password2 += allChars[randomIndex];
  }         


    // Display the passwords in the buttons
    document.getElementById("password1").textContent = password1;
    document.getElementById("password2").textContent = password2;
}   
   