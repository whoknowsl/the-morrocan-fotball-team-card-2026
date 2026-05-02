const footballTeam = {
  team: "Morocco national football team",
  year: 2026,
  headCoach: "Mohamed Ouahbi",
  players: [
    { name: "Yassine Bounou", position: "Goalkeeper", isCaptain: true },
    { name: "El Mehdi Benabid", position: "Goalkeeper", isCaptain: false },
    { name: "Mehdi Harrar", position: "Goalkeeper", isCaptain: false },
    { name: "Noussair Mazraoui", position: "Defender", isCaptain: false },
    { name: "Achraf Hakimi", position: "Defender", isCaptain: false },
    { name: "Souffian El Karouani", position: "Defender", isCaptain: false },
    { name: "Anass Salah-Eddine", position: "Defender", isCaptain: false },
    { name: "Chadi Riad", position: "Defender", isCaptain: false },
    { name: "Zakaria El Ouahdi", position: "Defender", isCaptain: false },
    { name: "Brahim Díaz", position: "Midfielder", isCaptain: false },
    { name: "Azzedine Ounahi", position: "Midfielder", isCaptain: false },
    { name: "Ismael Saibari", position: "Midfielder", isCaptain: false },
    { name: "Oussama Targhaline", position: "Midfielder", isCaptain: false },
    { name: "Neil El Aynaoui", position: "Midfielder", isCaptain: false },
    { name: "Bilal El Khannouss", position: "Midfielder", isCaptain: false },
    { name: "Mohamed Hrimat", position: "Midfielder", isCaptain: false },
    { name: "Samir El Mourabet", position: "Midfielder", isCaptain: false },
    { name: "Ayoub El Kaabi", position: "Forward", isCaptain: false },
    { name: "Soufiane Rahimi", position: "Forward", isCaptain: false },
    { name: "Ayoub El Kaabi", position: "Forward", isCaptain: false },
    { name: "Amine Adli", position: "Forward", isCaptain: false },
    { name: "Abde Ezzalzouli", position: "Forward", isCaptain: false },
    { name: "Chemsdine Talbi", position: "Forward", isCaptain: false },
    { name: "Gessime Yassine", position: "Forward", isCaptain: false },
    { name: "Yassir Zabiri", position: "Forward", isCaptain: false },
    { name: "Rayane Bounida", position: "Forward", isCaptain: false },
  ],
};

const teamName = document.getElementById("team");
teamName.textContent = ` ${footballTeam.team}`;
const currentYear = document.getElementById("year");
currentYear.textContent = ` ${footballTeam.year}`;
const teamHeadCoash = document.getElementById("head-coach");
teamHeadCoash.textContent = ` ${footballTeam.headCoach}`;
const select = document.getElementById("players");
const cards = document.getElementById("player-cards");

function playerCards(playerPostion) {
  const positions =
    playerPostion === "all"
      ? footballTeam.players
      : footballTeam.players.filter(
          (player) => player.position.toLowerCase() === playerPostion,
        );
  return positions.map(({ name, position, isCaptain }) => {
    return `<div class="player-card">
    <h2>${isCaptain ? "(Captain)" : ""} ${name}</h2>
    <p>Position: ${position}</p>
    </div>`;
  });
}
renderCards("all");
function renderCards(playerPostion) {
  cards.innerHTML = playerCards(playerPostion).join("");
}
select.addEventListener("change", (e) => {
  renderCards(e.target.value);
});
