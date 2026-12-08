const $ = (id) => document.getElementById(id);
const getName = () => $("playerName").value.trim() || "Игрок";

$("createBtn").addEventListener("click", async () => {
  $("homeMessage").textContent = "";
  try { await Lobby.create(getName()); }
  catch (error) { $("homeMessage").textContent = error.message; }
});

$("showJoinBtn").addEventListener("click", () => {
  $("joinPanel").classList.toggle("hidden");
  $("roomCode").focus();
});

$("joinBtn").addEventListener("click", async () => {
  $("homeMessage").textContent = "";
  try { await Lobby.join($("roomCode").value.trim().toUpperCase(), getName()); }
  catch (error) { $("homeMessage").textContent = error.message; }
});

$("singleBtn").addEventListener("click", async () => {
  $("homeMessage").textContent = "";
  try { await SingleGame.start(getName()); }
  catch (error) { $("homeMessage").textContent = error.message; }
});

$("leaveLobbyBtn").addEventListener("click", () => Lobby.leave());
$("backHomeBtn").addEventListener("click", () => {
  SingleGame.stop();
  $("singleScreen").classList.add("hidden");
  $("homeScreen").classList.remove("hidden");
});

$("copyCodeBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(Lobby.code);
    $("copyCodeBtn").textContent = "Код скопирован";
    setTimeout(() => $("copyCodeBtn").textContent = "Скопировать код", 1500);
  } catch {
    $("copyCodeBtn").textContent = `Код: ${Lobby.code}`;
  }
});

window.addEventListener("keydown", (event) => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(key)) event.preventDefault();
  Lobby.keys[key] = true;
  SingleGame.keys[key] = true;
});
window.addEventListener("keyup", (event) => {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  Lobby.keys[key] = false;
  SingleGame.keys[key] = false;
});
