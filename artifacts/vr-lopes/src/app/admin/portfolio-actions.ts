"use server";

import { PORTFOLIO_ITEMS, type PortfolioItem } from "@/data/portfolio";

/**
 * Compatibilidade com a antiga página /portfolio, que hoje redireciona para
 * /projetos. As operações de escrita foram removidas: o CRUD oficial vive em
 * project-actions.ts e altera a mesma coleção exibida em /projetos.
 */
export async function getPortfolioItems(): Promise<PortfolioItem[]> {
  return PORTFOLIO_ITEMS;
}
