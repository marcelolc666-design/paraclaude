export interface ItemMenu {
  rotulo: string;
  href: string;
}

/** Só entram páginas que já existem; as próximas stories acrescentam as demais. */
export const menu: ItemMenu[] = [
  { rotulo: 'Início', href: '/' },
  { rotulo: 'Quem somos', href: '/quem-somos/' },
  { rotulo: 'Soluções', href: '/solucoes/' },
  { rotulo: 'Método', href: '/metodo/' },
  { rotulo: 'Segmentos', href: '/segmentos/' },
  { rotulo: 'Programas', href: '/programas/pac/' },
  { rotulo: 'Contato', href: '/contato/' },
];
