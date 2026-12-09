const arcadeCards = [
  {
    title: 'Little Driver',
    description: 'Race along winding roads',
    url: 'little-driver/',
    art: '<svg aria-hidden="true" focusable="false" viewBox="0 0 300 190"><rect width="300" height="190" fill="#a5defa"/><circle cx="250" cy="35" r="20" fill="#ffe17b"/><path d="M0 100Q60 10 150 100Q230 25 300 100V190H0" fill="#83ce79"/><path d="M135 90H165L270 190H30Z" fill="#586b79"/><path d="M150 100V190" stroke="#fff" stroke-width="3" stroke-dasharray="10 10"/><rect x="98" y="125" width="104" height="46" rx="14" fill="#d73542"/><path d="M113 125L125 103H175L187 125Z" fill="#314c62"/><path d="M108 140H135M165 140H192" stroke="#ff9d9d" stroke-width="6"/><rect x="130" y="151" width="40" height="10" rx="2" fill="white"/></svg>'
  },
  {
    title: 'Little Pilot',
    description: 'Fly through golden rings',
    url: 'little-flight/?mode=pilot',
    art: '<svg aria-hidden="true" focusable="false" viewBox="0 0 300 190"><rect width="300" height="190" fill="#7bcaf5"/><g fill="white"><ellipse cx="55" cy="45" rx="50" ry="18"/><ellipse cx="250" cy="120" rx="55" ry="20"/></g><circle cx="150" cy="65" r="38" fill="none" stroke="#ffd34f" stroke-width="9"/><path d="M140 95L50 142L50 155L140 139L140 165L115 178H185L160 165V139L250 155V142L160 95Z" fill="#e9f4fa"/><ellipse cx="150" cy="130" rx="13" ry="40" fill="#e64c50"/></svg>'
  },
  {
    title: 'Space Explorer',
    description: 'Discover planets and crystals',
    url: 'little-flight/?mode=space',
    art: '<svg aria-hidden="true" focusable="false" viewBox="0 0 300 190"><rect width="300" height="190" fill="#18234e"/><circle cx="240" cy="50" r="32" fill="#b48ae7"/><ellipse cx="240" cy="50" rx="50" ry="10" fill="none" stroke="#e4b9ff" stroke-width="5" transform="rotate(-20 240 50)"/><g fill="white"><circle cx="30" cy="35" r="2"/><circle cx="90" cy="70" r="3"/><circle cx="190" cy="30" r="2"/><circle cx="260" cy="150" r="3"/></g><path d="M150 55Q180 85 170 140L190 160L160 153H140L110 160L130 140Q120 85 150 55" fill="#eaf5ff"/><circle cx="150" cy="103" r="13" fill="#53c9ed"/><path d="M140 155L150 185L160 155" fill="#ffb64d"/></svg>'
  }
];

document.getElementById('moreGames').addEventListener('click', () => {
  const cards = arcadeCards.map(({ title, description, url, art }) => `
    <a class="arcade-card" href="${url}">
      ${art}
      <span class="arcade-card-copy">
        <strong>${title}</strong>
        <small>${description}</small>
        <span class="arcade-play" aria-hidden="true">▶ Play</span>
      </span>
    </a>`).join('');
  panel(`<h2>More Games</h2><div class="arcade-grid">${cards}</div>`);
});
