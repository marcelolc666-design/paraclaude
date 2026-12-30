export interface ItemMenu {
  rotulo: string;
  href: string;
}

/** Só entram páginas que já existem; as próximas stories acrescentam as demais. */
export const menu: ItemMenu[] = [
  { rotulo: 'Início', href: '/' },
  { rotulo: 'Soluções', href: '/#solucoes' },
  { rotulo: 'Contato', href: '/#contato' },
];
