const card = document.querySelector<HTMLElement>('.install')!;
const button = card.querySelector('button')!;

if (navigator.userAgent.includes('Windows')) {
  card.querySelector<HTMLInputElement>('input[value=windows]')!.checked = true;
}

// Without this script the button does nothing, so it is hidden until here.
button.hidden = !navigator.clipboard;
const label = button.title;
let timer: number | undefined;

function show(copied: boolean) {
  clearTimeout(timer);
  button.classList.toggle('copied', copied);
  button.title = button.ariaLabel = copied ? button.dataset.done! : label;
}

button.addEventListener('click', async () => {
  const system = card.querySelector<HTMLInputElement>('input:checked')!.value;
  try {
    await navigator.clipboard.writeText(card.querySelector(`.${system} code`)!.textContent!);
  } catch {
    return; // Refused by the browser: the command can still be selected.
  }
  show(true);
  timer = window.setTimeout(() => show(false), 2000);
});
card.addEventListener('change', () => show(false));
