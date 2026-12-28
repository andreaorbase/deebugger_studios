// Long project lists: the button shows the rest of the cards
var more = document.getElementById("show-more");
if (more) {
  more.addEventListener("click", function () {
    var hidden = document.querySelectorAll(".project-grid > [hidden]");
    hidden.forEach(function (card) { card.hidden = false; });
    more.parentElement.remove();
    hidden[0].querySelector(".project-info").focus();
  });
}
