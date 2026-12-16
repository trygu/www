const cards = document.querySelector('.cards');
const picker = document.querySelector('.picker');
const seasons = [
  ['cherry', 'Cherry blossoms above a striped curtain', 'petal'],
  ['peony', 'Butterflies among red peonies', 'butterfly'],
  ['maple', 'A deer under autumn maple leaves', 'leaf'],
  ['crane-pine', 'A crane beneath a red sun', 'snow']
];

function showSeason(index) {
  const [motif, description, detail] = seasons[index];
  const [left, right, front] = cards.querySelectorAll('img');
  left.src = `/kanjifuda/n5-${seasons[(index + 1) % 4][0]}.jpg`;
  right.src = `/kanjifuda/n5-${index === 3 ? 'pampas' : seasons[(index + 3) % 4][0]}.jpg`;
  front.src = `/kanjifuda/n5-${motif}.jpg`;
  front.alt = description;
  Array.from(picker.children).forEach((button, i) => {
    button.setAttribute('aria-pressed', i === index);
  });

  cards.querySelectorAll('.detail').forEach(element => element.remove());
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const count = { petal: 6, butterfly: 2, leaf: 4, snow: 12 }[detail];
  for (let i = 0; i < count; i++) {
    const element = document.createElement('span');
    element.className = `detail ${detail}`;
    element.setAttribute('aria-hidden', 'true');
    element.style.left = `${(i + 0.5) * 100 / count}%`;
    element.style.animationDelay = `${(i * 0.43) % 1.2}s`;
    element.style.animationDuration = `${3 + (i * 0.27) % 0.8}s`;
    cards.append(element);
  }
}

Array.from(picker.children).forEach((button, i) => {
  button.addEventListener('click', () => showSeason(i));
});
// Spring starts in March, winter in December.
showSeason(Math.floor(((new Date().getMonth() + 10) % 12) / 3));
picker.hidden = false;
