
function openPage(name) {
  const panel = document.getElementById("panel");

  const descriptions = {
    "Payload Manager":
      "Payload manager is under development.",
    "Homebrew Library":
      "Your homebrew library will appear here.",
    "System Information":
      "No PS4 console is connected.",
    "Settings":
      "NovaHEN settings are coming soon."
  };

  panel.textContent = descriptions[name];
}
