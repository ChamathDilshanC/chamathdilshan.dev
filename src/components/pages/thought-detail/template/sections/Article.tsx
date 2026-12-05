/**
 * @file Article.tsx
 * @description Thought article template — “Section 3 - Article” section: the
 *              CMS article body split around its first two images (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-06
 */

import { Media } from "@/components/media/Media";
import type { Article } from "@/content/contracts";
import { NO_IMAGE } from "@/content/site";
import { ArticleBlocks, articleBlocks, splitArticle, splitLead } from "../ArticleBlocks";

/**
 * Thought article template — “Section 3 - Article” section (all breakpoints).
 *
 * Renders the article body in the template's three text blocks around two
 * full-width images (see `splitArticle`); a slot with nothing to show is left
 * out. Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @param props.article - The article shown.
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <Article article={article} />
 */
export function Article({ article }: { article: Article }): React.JSX.Element {
  // The opening paragraphs are shown as the Overview lead (see splitLead).
  const slots = splitArticle(splitLead(articleBlocks(article)).rest);
  return (
    <div className="framer-1iiiua" data-framer-name="Section 3 - Article">
      <div className="framer-184dnyu" data-framer-name="Article 1">
        <div className="ssr-variant hidden-1wiy2vc hidden-ziyve2">
          <div className="framer-k42ch7" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(75px)"}} data-fx="framer-k42ch7">
            <ArticleBlocks nodes={slots.text[0]} id="t0" />
          </div>
        </div>
        <div className="ssr-variant hidden-1guz46k">
          <div className="framer-k42ch7" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"none"}} data-fx="framer-k42ch7">
            <ArticleBlocks nodes={slots.text[0]} id="t0" />
          </div>
        </div>
        {slots.images[0] ? (
          <div className="framer-1aifd5m" data-framer-name="Image 1">
            <div className="framer-1ur231s-container" data-framer-name="Image 1" style={{"willChange":"transform","opacity":"1","transform":"scale(1.4)"}} data-fx="framer-1ur231s-container">
              <Media
                autoPlay={true}
                backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                captionMaxWidth={250}
                controls={false}
                disableHover={true}
                hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                imageFilters={{"brightness":100,"grayscale":0}}
                loop={true}
                mediaType="image"
                muted={true}
                objectFit="cover"
                overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                playInCanvas={true}
                radius={0}
                reveal={{"direction":"split-v","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                startTime={0}
                subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                subtitleMaxWidth={250}
                textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                variantId="default"
                videoSourceType="upload"
                videoUrl=""
                image={slots.images[0] ?? NO_IMAGE}
                caption={article.title}
                subtitle={article.author.name}
              />
            </div>
          </div>
        ) : null}
        {slots.text[1].length > 0 ? (
          <>
          <div className="ssr-variant hidden-1wiy2vc hidden-ziyve2">
            <div className="framer-10np2g6" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(75px)"}} data-fx="framer-10np2g6">
              <ArticleBlocks nodes={slots.text[1]} id="t1" />
            </div>
          </div>
          <div className="ssr-variant hidden-1guz46k">
            <div className="framer-10np2g6" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"none"}} data-fx="framer-10np2g6">
              <ArticleBlocks nodes={slots.text[1]} id="t1" />
            </div>
          </div>
          </>
        ) : null}
      </div>
      {slots.images[1] || slots.text[2].length > 0 ? (
        <div className="framer-1d118x8" data-framer-name="Article 2">
          {slots.images[1] ? (
            <div className="framer-sz2neq" data-framer-name="Image 2">
              <div className="framer-pffdmj-container" data-framer-name="Image 2" style={{"willChange":"transform","opacity":"1","transform":"scale(1.4)"}} data-fx="framer-pffdmj-container">
                <Media
                  autoPlay={true}
                  backgroundColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                  captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  captionMaxWidth={250}
                  controls={false}
                  disableHover={true}
                  hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                  imageFilters={{"brightness":100,"grayscale":0}}
                  loop={true}
                  mediaType="image"
                  muted={true}
                  objectFit="cover"
                  overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                  playInCanvas={true}
                  radius={0}
                  reveal={{"direction":"split-v","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                  startTime={0}
                  subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                  subtitleMaxWidth={250}
                  textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                  transition={{"delay":0,"duration":1.6,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                  variantId="default"
                  videoSourceType="upload"
                  videoUrl=""
                  image={slots.images[1] ?? NO_IMAGE}
                  caption={article.title}
                  subtitle={article.author.name}
                />
              </div>
            </div>
          ) : null}
          <div className="ssr-variant hidden-1wiy2vc hidden-ziyve2">
            <div className="framer-1p7e4fi" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(75px)"}} data-fx="framer-1p7e4fi">
              <ArticleBlocks nodes={slots.text[2]} id="t2" />
            </div>
          </div>
          <div className="ssr-variant hidden-1guz46k">
            <div className="framer-1p7e4fi" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"opacity":"1","transform":"none"}} data-fx="framer-1p7e4fi">
              <ArticleBlocks nodes={slots.text[2]} id="t2" />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
