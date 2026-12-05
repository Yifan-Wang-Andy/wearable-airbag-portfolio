const navigation = document.querySelector('.media-nav');
const tabs = Array.from(navigation.querySelectorAll('a'));
const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));
function select(index) {
  tabs.forEach((tab, position) => {
    const selected = position === index;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[position].hidden = !selected;
  });
}
function selectFromLocation() {
  const index = tabs.findIndex(tab => tab.hash === location.hash);
  if (index >= 0) select(index);
}
navigation.setAttribute('role', 'tablist');
tabs.forEach((tab, i) => {
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panels[i].id);
  panels[i].setAttribute('role', 'tabpanel');
  panels[i].setAttribute('aria-labelledby', tab.id);
  panels[i].tabIndex = 0;
  tab.addEventListener('click', event => {
    event.preventDefault();
    select(i);
    history.replaceState(null, '', tab.hash);
  });
  tab.addEventListener('keydown', event => {
    const destination = {Home:0, End:tabs.length - 1, ArrowLeft:(i + tabs.length - 1) % tabs.length, ArrowRight:(i + 1) % tabs.length};
    if (event.key === ' ') {
      event.preventDefault();
      tab.click();
    } else if (Object.hasOwn(destination, event.key)) {
      event.preventDefault();
      const target = tabs[destination[event.key]];
      target.focus();
      target.click();
    }
  });
});
select(0);
selectFromLocation();
document.documentElement.classList.add('enhanced');
window.addEventListener('hashchange', selectFromLocation);

// Add a playable MP4 or WebM URL to a video slot when its footage is ready.
document.querySelectorAll('figure[data-video-src]').forEach(figure => {
  const source = figure.dataset.videoSrc.trim();
  if (!source) return;
  const player = document.createElement('video');
  player.controls = true;
  player.playsInline = true;
  player.preload = 'metadata';
  player.setAttribute('aria-label', figure.querySelector('figcaption span').textContent);
  player.src = source;
  figure.querySelector('.blank').replaceWith(player);
  figure.querySelector('.pending').remove();
});
