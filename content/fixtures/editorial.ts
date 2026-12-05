/**
 * @file editorial.ts
 * @description The bundled editorial content as one object: the fallback for
 * anything the CMS does not serve, and the source of the backend's defaults.
 *
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */
import type { EditorialContent } from "../mappers/sections";
import { home } from "./home";
import { interfaceText } from "./interface";
import { aboutPage, chatContent, legalDocuments, pageContent, seoContent } from "./pages";
import { navigation, profile } from "./profile";

export const editorialFallback: EditorialContent = {
  profile,
  navigation,
  home,
  about: aboutPage,
  pages: pageContent,
  seo: seoContent,
  legal: legalDocuments,
  chat: chatContent,
  ui: interfaceText,
};
