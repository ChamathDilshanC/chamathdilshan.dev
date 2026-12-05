/**
 * @file Header.tsx
 * @description Thought article template — “Section 1 - Header” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import { Media } from "@/components/media/Media";
import { Chars, Words } from "@/components/framer/Words";
import { articleImage } from "@/content/site";
import { formatArticleDate, readingLabel } from "@/content/posts";
import type { ThoughtProps } from "../data";

/**
 * Thought article template — “Section 1 - Header” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <Header />
 */
export function Header({ article }: ThoughtProps): React.JSX.Element {
  return (
    <section className="framer-6b8ml6" data-framer-name="Section 1 - Header">
      <div className="framer-3sj0lm" data-framer-name="SEO H1 (hidden)" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
        <h1 className="framer-text framer-styles-preset-15p5pto" data-styles-preset="PA4H2TVwk" dir="auto">
          {article.title}
        </h1>
      </div>
      <div className="framer-1ktyaz5" data-framer-name="Left">
        <div className="framer-8odhc1 hidden-1wiy2vc" data-framer-name="Right">
          <div className="framer-1yrtu4e" data-framer-name="Author">
            <div className="framer-1i8ndo1-container" data-framer-name="Author Photo">
              <Media
                autoPlay={true}
                backgroundColor="var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"
                captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"24px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                captionMaxWidth={250}
                controls={false}
                disableHover={true}
                hoverSettings={{"cursorDelay":true,"effect":"parallax"}}
                imageFilters={{"brightness":100,"grayscale":100}}
                loop={true}
                mediaType="image"
                muted={true}
                objectFit="cover"
                overlay={{"blendMode":"difference","blur":0,"color":"rgba(0, 0, 0, 0)"}}
                playInCanvas={true}
                radius={0}
                reveal={{"direction":"right","enable":true,"replay":false,"start":"center","trigger":"inView"}}
                startTime={0}
                subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                subtitleMaxWidth={250}
                textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                transition={{"delay":0.4,"duration":0.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                variantId="default"
                videoSourceType="upload"
                videoUrl=""
                image={articleImage(article)}
                caption={article.title}
                subtitle={article.author.name}
              />
            </div>
            <div className="framer-r6vkem" data-framer-name="Author" style={{"willChange":"transform","opacity":"0","transform":"translateY(15px)"}} data-fx="framer-r6vkem">
              <div className="framer-l4nzmf" data-framer-name="Written by" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}}>
                  Written by
                </p>
              </div>
              <div className="framer-1nyq9et" data-framer-name="Author" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                  {article.author.name}
                </p>
              </div>
            </div>
          </div>
          <div className="ssr-variant">
            <div className="framer-3exmte" data-framer-name="Lines">
              <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-horizontal-graphite.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"11px auto"}} />
            </div>
          </div>
        </div>
        <div className="framer-197i8q4" data-framer-name="Left">
          <div className="framer-mzhats">
            <div className="framer-mlme3w" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-mlme3w">
              <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                <time dateTime={article.publishedAt}>
                  {formatArticleDate(article.publishedAt, "long")}
                </time>
              </p>
            </div>
          </div>
          <div className="framer-utgkex" data-framer-name="Headline">
            <div className="ssr-variant">
              <div className="framer-zv5800" data-framer-name="Headline" data-framer-component-type="RichTextContainer" style={{"willChange":"transform","opacity":"0","transform":"translateY(75px)"}} data-fx="framer-zv5800">
                <h2 className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                  {article.title}
                </h2>
              </div>
            </div>
            <div className="ssr-variant">
              <div className="framer-1ggf0qa-container">
                <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0,\"once\":true}"}>
                  <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                </div>
              </div>
            </div>
          </div>
          <div className="framer-up1bm9" data-framer-name="Subtitle">
            <div className="framer-f0pawl" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-f0pawl">
              <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                <Chars text={article.excerpt} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </h4>
            </div>
          </div>
          <div className="framer-1hj3qxf" data-framer-name="Reading Time">
            <div className="framer-wkyfgz" data-framer-name="Reading Time" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-wkyfgz">
              <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-1beba44d-f9c2-41a1-ab56-727d8a1054a2, rgb(173, 173, 173))"}}>
                <Words text="Reading Time" style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
              </p>
            </div>
            <div className="framer-1yfw1sq">
              <div className="framer-3pjq1o" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-3pjq1o">
                <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                  <Chars text={readingLabel(article.readingMinutes)} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(10px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
