// Little animation for chef bot
const chefBot = document.querySelector(".chef-bot");

function wave() {
  chefBot.style.transform = "translateY(-5px)";
  setTimeout(() => {
    chefBot.style.transform = "translateY(0)";
  }, 300);
}

// Make the bot bounce every 2 seconds
setInterval(wave, 2000);
