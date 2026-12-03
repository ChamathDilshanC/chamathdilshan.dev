/**
 * @file index.ts
 * @description Resolves the content repository used by every public page.
 *
 * Phase 01 always returns the local fixture repository. Phase 02 adds an
 * API-backed implementation of the same interface and selects it here (for
 * example when NEXT_PUBLIC_API_URL is set), with no UI changes.
 *
 * @author ChamathDilshanC
 * @created 2026-12-03
 * @lastModified 2026-12-03
 */
import { cache } from "react";
import { LocalPortfolioRepository } from "./local-repository";
import type { PortfolioContentRepository } from "./portfolio-repository";

export type { Adjacent, PortfolioContentRepository } from "./portfolio-repository";

/** One repository instance per server request (React cache). */
export const getRepository = cache((): PortfolioContentRepository => new LocalPortfolioRepository());
