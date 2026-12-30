const menu = document.querySelector<HTMLDetailsElement>('.menu-celular');

menu?.addEventListener('click', (evento) => {
  if (evento.target instanceof HTMLAnchorElement) menu.open = false;
});

menu?.addEventListener('keydown', (evento) => {
  if (evento.key !== 'Escape' || !menu.open) return;
  menu.open = false;
  menu.querySelector('summary')?.focus();
});
