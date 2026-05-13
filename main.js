  const pasword = document.getElementById("psw");
  const unlock = document.getElementById("d");
  const show = document.getElementById("wrong");
  const text = document.getElementById("text");
  const copy2 = document.getElementById("copy");
  show.style.margin = "6px"
  
function check() {
if (pasword.value === "--Copy") {
  unlock.style.display = "block"
  show.innerText = "Correct Pasword"
  show.style.color = "lime"
  text.innerText = "Now you can Copy your image link"
  } else {
    show.innerText = "Wrong Pasword"
    show.style.color = "red"
  }
}

function copy() {
  copy2.innerText = "Copied!"
  setTimeout(() => {
    copy2.innerText = "Copy"
  }, 2000);
  navigator.clipboard.writeText("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBsLaTUE_0L85l9jc-mTay1C5K7YpsE5AkaMrK5b8J6A&s=10")
}
