const slider = document.querySelector(".slider");
const generatebtn = document.querySelector(".generate-btn");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const num = document.getElementById("numbers");
const symbol = document.getElementById("symbol");
const circle = document.querySelector(".circle");
const datalength = document.querySelector("[data-length]");
const allcheckbox = document.querySelectorAll("input[type=checkbox]");
const datapass = document.querySelector("[data-pass]");
const datacopybtn = document.querySelector("[data-copy-btn]");
const datacopymsg = document.querySelector("[data-copymsg]");
const symbols = '~`!@#$%^&*()_-+={[]}|:;"<,>.?/';

let password = "";
let passwordlength = 10;
let checkcount = 0;
//set strength circle to gray

//set password length
function handleslider() {
  slider.value = passwordlength;
  datalength.innerHTML = passwordlength;
}
handleslider();

//set indicator

function setIndicator(color) {
  circle.style.backgroundColor = color;
  //shadow
}

function getradomint(min, max) {
   return Math.floor(Math.random() * (max - min)) + min;
}
function generaterandno() {
  return getradomint(0, 10);
}

function generatelowercase() {
  return String.fromCharCode(getradomint(97, 123));
}

function generateuppercase() {
  return String.fromCharCode(getradomint(65, 91));
}

function generatesymbol() {
  const randomno = getradomint(0, symbols.length);
  return symbols.charAt(randomno);
}

function calcstrength() {

  let hasupper = uppercase.checked;
  let haslower = lowercase.checked;
  let hasNum = num.checked;
  let hasSymbol = symbol.checked;

  if (hasupper && haslower && (hasNum || hasSymbol) && passwordlength >= 8) {
    setIndicator("#0f0");
  } else if (
    (haslower || hasupper) &&
    (hasNum || hasSymbol) &&
    passwordlength >= 6
  ) {
    setIndicator("ff0");
  } else {
    setIndicator("f00");
  }
}

async function copyContent() {
  try {
    await navigator.clipboard.writeText(datapass.value);
    datacopymsg.innerHTML = "copied";
  } catch (e) {
    datacopymsg.innerHTML = "Failed";
  }
  //to make copy wala visible
  datacopymsg.classList.add("active");

  setTimeout(() => {
    datacopymsg.classList.remove("active");
  }, 2000);
}
function handleCheckboxChange() {
  checkcount = 0;
  allcheckbox.forEach((checkbox) => {
    if (checkbox.checked) checkcount++;
  });

  //special condition

  if (passwordlength < checkcount) {
    passwordlength = checkcount;
    handleslider();
  }
}

allcheckbox.forEach((checkbox) => {
  checkbox.addEventListener("change", handleCheckboxChange);
});

slider.addEventListener("input", (e) => {
  passwordlength = e.target.value;
  handleslider();
});

datacopybtn.addEventListener("click", () => {
  if (password.length > 0) {
    copyContent();
  }
});

generatebtn.addEventListener('click', () => {
    //none of the checkbox is slected
    if(checkcount<=0) {
        return;
    }

    if(passwordlength<checkcount){
        passwordlength  = checkcount;
        handleslider();
    }

    //let find password
   console.log("hello");
    //remove old pass

    password = "";
    
    //let put the checkbox



    let funarr =[];

  if (uppercase.checked) funarr.push(generateuppercase);
  if (lowercase.checked) funarr.push(generatelowercase);
  if (num.checked) funarr.push(generaterandno);
  if (symbol.checked) funarr.push(generatesymbol);

    //complesary addition
    for(let i = 0;i<funarr.length;i++){
        password +=funarr[i]();
    }


    console.log("start");
    //remaning addition
    for(let i = 0;i<passwordlength-funarr.length;i++){
        let randomIndex = getradomint(0,funarr.length);
        console.log("sdsdv");
        password += funarr[randomIndex]();
    }
   console.log("middle");
    //suffle the password

    password = shufflepass(Array.from(password));

    datapass.value = password;
    //calculation strength
    calcstrength();
    console.log("end");
});

//shuffle
function shufflepass(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join("");
}












