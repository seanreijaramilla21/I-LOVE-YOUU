function nextWindow(current, next) {
  document.getElementById(current).style.display = "none";
  document.getElementById(next).style.display = "block";

  // Stack effect
  if (next === "window2") {
    document.getElementById(next).style.top = "160px";
    document.getElementById(next).style.left = "160px";
  }
  if (next === "window3") {
    document.getElementById(next).style.top = "220px";
    document.getElementById(next).style.left = "220px";
  }
}

function closeWindow(id){
  document.getElementById(id).style.display = "none";
}
