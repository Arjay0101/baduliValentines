const gift1 = document.getElementById("gift1");
let count = 0;

function giftOne() {
  if (count % 1 === 0) {
    gift1.style.display = "block";
  }
  
}

function goBack(){
  if(count % 1 === 0){
    gift1.style.display = "none";
  }
  }


  const gift2 = document.getElementById("gift2");
const button = document.getElementById("button");
let bilang = 0;

function otherGift() {
  if (bilang % 2 === 0) {
    gift2.style.display = "block";
    button.textContent = "Hide extra gift";
  } else {
    gift2.style.display = "none";
    button.textContent = "Additional Gift";
  }
  bilang++;
}
