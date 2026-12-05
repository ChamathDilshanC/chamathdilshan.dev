/**
 * @file index.ts
 * @description Resolves the content repository used by every public page: the
 * API-backed one when NEXT_PUBLIC_API_URL is set, otherwise the bundled
 * fixtures, so development and tests need no backend.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-05
 */
import { cache } from "react";
import { API_URL } from "@/lib/api";
import { ApiPortfolioRepository } from "./api-repository";
import { LocalPortfolioRepository } from "./local-repository";
import type { PortfolioContentRepository } from "./portfolio-repository";

export type { Adjacent, PortfolioContentRepository } from "./portfolio-repository";

/** One repository instance per server request (React cache). */
export const getRepository = cache(
  (): PortfolioContentRepository => (API_URL ? new ApiPortfolioRepository() : new LocalPortfolioRepository()),
);
