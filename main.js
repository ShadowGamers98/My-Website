  const pasword = document.getElementById("psw");
  const unlock = document.getElementById("d");
  const show = document.getElementById("wrong");
  const text = document.getElementById("text");
  show.style.margin = "6px"
  
function check() {
if (pasword.value === "959595") {
  unlock.style.display = "block"
  show.innerText = "Correct Pasword"
  show.style.color = "lime"
  text.innerText = "Download link is unlock, now you can Download your Acode Pro Apk"
  } else {
    show.innerText = "Wrong Pasword"
    show.style.color = "red"
  }
}
