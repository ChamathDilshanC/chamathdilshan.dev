/**
 * @file Summary.tsx
 * @description Thought article template — “Section 4 - Summary” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-05
 */

import Link from "next/link";
import { Media } from "@/components/media/Media";
import { Chars } from "@/components/framer/Words";
import { articleImage } from "@/content/site";
import { formatArticleDate } from "@/content/posts";
import type { ThoughtProps } from "../data";

/**
 * Thought article template — “Section 4 - Summary” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <Summary />
 */
export function Summary({ article, previous }: ThoughtProps): React.JSX.Element {
  return (
    <div className="framer-118joel" data-framer-name="Section 4 - Summary">
      <div className="framer-1j9kcr7" data-framer-name="Content">
        <div className="ssr-variant hidden-1wiy2vc hidden-ziyve2">
          <svg className="framer-ktyyjy" data-framer-name="Headline" data-framer-component-type="RichTextContainer" viewBox="0 0 1040 101" style={{"willChange":"transform","opacity":"0","transform":"translateY(-63px)"}} data-fx="framer-ktyyjy">
            <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
              <h3 style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"101.1188894872255px","--framer-font-weight":"700","--framer-letter-spacing":"-0.06em","--framer-line-height":"100%","--framer-text-alignment":"center","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-text-transform":"uppercase"}} className="framer-text">
                Thanks for reading
              </h3>
            </foreignObject>
          </svg>
        </div>
        <div className="ssr-variant hidden-1guz46k">
          <svg className="framer-ktyyjy" data-framer-name="Headline" data-framer-component-type="RichTextContainer" viewBox="0 0 328.92 32" style={{"opacity":"1","transform":"none"}} data-fx="framer-ktyyjy">
            <foreignObject width="100%" height="100%" className="framer-fit-text" transform="scale(1)" style={{"overflow":"visible","transformOrigin":"center center"}}>
              <h3 style={{"--font-selector":"SW50ZXItQm9sZA==","--framer-font-size":"32px","--framer-font-weight":"700","--framer-letter-spacing":"-0.06em","--framer-line-height":"100%","--framer-text-alignment":"center","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-text-transform":"uppercase"}} className="framer-text">
                Thanks for reading
              </h3>
            </foreignObject>
          </svg>
        </div>
        <div className="framer-2qgwss" data-framer-name="Left">
          <div className="framer-qa1v44" data-framer-name="Photo">
            <div className="framer-503t1g-container" data-framer-name="Author Photo">
              <Media
                autoPlay={true}
                backgroundColor="var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"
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
          </div>
          <div className="framer-bpjyqy" data-framer-name="Right">
            <div className="framer-bj3n6p" data-framer-name="Content">
              <div className="framer-2m9qlz">
                <div className="ssr-variant">
                  <div className="framer-14xguoa" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-14xguoa">
                    <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                      <time dateTime={article.publishedAt}>
                        {formatArticleDate(article.publishedAt, "long")}
                      </time>
                    </p>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-1wiy2vc hidden-ziyve2">
                <div className="framer-1tb8m7c" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1tb8m7c">
                  <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    <Chars text={article.title} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(20px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                  </h4>
                </div>
              </div>
              <div className="ssr-variant hidden-1guz46k">
                <div className="framer-1tb8m7c" data-framer-name="Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}} data-fx="framer-1tb8m7c">
                  <h4 className="framer-text framer-styles-preset-djcwi0" data-styles-preset="M_J4yC9uA" style={{"--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    {article.title}
                  </h4>
                </div>
              </div>
              <div className="ssr-variant hidden-1wiy2vc hidden-ziyve2">
                <div className="framer-1qdvul" data-framer-name="Author" style={{"willChange":"transform","opacity":"0","transform":"translateY(18px)"}} data-fx="framer-1qdvul">
                  <div className="framer-1uwfhx9" data-framer-name="By" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                      By
                    </h6>
                  </div>
                  <div className="framer-ir4r4l" data-framer-name="Author" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                      {article.author.name}
                    </h6>
                  </div>
                </div>
              </div>
              <div className="ssr-variant hidden-1guz46k">
                <div className="framer-1qdvul" data-framer-name="Author" style={{"opacity":"1","transform":"none"}} data-fx="framer-1qdvul">
                  <div className="framer-1uwfhx9" data-framer-name="By" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                      By
                    </h6>
                  </div>
                  <div className="framer-ir4r4l" data-framer-name="Author" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <h6 className="framer-text framer-styles-preset-179ygvw" data-styles-preset="VnkO0rxnY" style={{"--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                      {article.author.name}
                    </h6>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-qu7s54" data-framer-name="Share on social">
              <div className="framer-2g6ros" data-framer-name="Title">
                <div className="framer-14tf39j" data-framer-name="SHARE THIS ARTICLE ON SOCIAL" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-v1zc9k" data-styles-preset="bJtpQ5zjx" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}}>
                    SHARE ARTICLE ON SOCIAL
                  </p>
                </div>
              </div>
              <div className="framer-1ofl4rc" data-framer-name="Social Links">
                <div className="framer-9noiut-container" data-framer-name="Social Share 1">
                  <div role="button" aria-label="Share on Twitter" tabIndex={0} style={{"display":"flex","justifyContent":"center","alignItems":"center","overflow":"visible"}}>
                    <div style={{"borderRadius":"4px","padding":"16px","background":"transparent","overflow":"visible","borderWidth":"0","borderStyle":"solid","borderColor":"transparent","display":"flex","alignItems":"center","gap":"0","outline":"none"}}>
                      <svg viewBox="0 0 1200 1227" height="20" fill="none">
                        <path fill="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))" fontSize="20" d="M714.163 519.284 1160.89 0h-105.86L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284h.026ZM569.165 687.828l-47.468-67.894-377.686-540.24h162.604l304.797 435.991 47.468 67.894 396.2 566.721H892.476L569.165 687.854v-.026Z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="framer-1dnscqa-container" data-framer-name="Social Share 2">
                  <div role="button" aria-label="Share on Facebook" tabIndex={0} style={{"display":"flex","justifyContent":"center","alignItems":"center","overflow":"visible"}}>
                    <div style={{"borderRadius":"4px","padding":"16px","background":"transparent","overflow":"visible","borderWidth":"0","borderStyle":"solid","borderColor":"transparent","display":"flex","alignItems":"center","gap":"0","outline":"none"}}>
                      <svg viewBox="0 0 24 24" height="20" width="20" fill="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="framer-1mjuiip-container" data-framer-name="Social Share 3">
                  <div role="button" aria-label="Share on LinkedIn" tabIndex={0} style={{"display":"flex","justifyContent":"center","alignItems":"center","overflow":"visible"}}>
                    <div style={{"borderRadius":"4px","padding":"16px","background":"transparent","overflow":"visible","borderWidth":"0","borderStyle":"solid","borderColor":"transparent","display":"flex","alignItems":"center","gap":"0","outline":"none"}}>
                      <svg viewBox="0 0 24 24" height="20" width="20" fill="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="framer-kuut10-container" data-framer-name="Social Share 4">
                  <div role="button" aria-label="Share on Reddit" tabIndex={0} style={{"display":"flex","justifyContent":"center","alignItems":"center","overflow":"visible"}}>
                    <div style={{"borderRadius":"4px","padding":"16px","background":"transparent","overflow":"visible","borderWidth":"0","borderStyle":"solid","borderColor":"transparent","display":"flex","alignItems":"center","gap":"0","outline":"none"}}>
                      <svg viewBox="0 0 24 24" height="20" width="20" fill="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))">
                        <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="framer-uc77ug-container" data-framer-name="Social Share 5">
                  <div role="button" aria-label="Share on WhatsApp" tabIndex={0} style={{"display":"flex","justifyContent":"center","alignItems":"center","overflow":"visible"}}>
                    <div style={{"borderRadius":"4px","padding":"16px","background":"transparent","overflow":"visible","borderWidth":"0","borderStyle":"solid","borderColor":"transparent","display":"flex","alignItems":"center","gap":"0","outline":"none"}}>
                      <svg viewBox="0 0 24 24" height="20" width="20" fill="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="framer-j8hpsp-container" data-framer-name="Social Share 6">
                  <div role="button" aria-label="Share on Telegram" tabIndex={0} style={{"display":"flex","justifyContent":"center","alignItems":"center","overflow":"visible"}}>
                    <div style={{"borderRadius":"4px","padding":"16px","background":"transparent","overflow":"visible","borderWidth":"0","borderStyle":"solid","borderColor":"transparent","display":"flex","alignItems":"center","gap":"0","outline":"none"}}>
                      <svg viewBox="0 0 24 24" height="20" width="20" fill="var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))">
                        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="framer-125xuc7" data-framer-name="Navigation">
          <div className="ssr-variant">
            <div className="framer-1anjrug-container" data-framer-name="Divider">
              <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))"}} />
              </div>
            </div>
          </div>
          <div className="framer-16ns661" data-framer-name="Previous/Next">
            {previous ? (
            <div className="framer-cebm82" data-framer-name="Previous">
              <div className="framer-1ylyizu-container">
                <div className="ssr-variant hidden-1wiy2vc">
                  <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-1wrx456 framer-1gd0ypu" data-framer-name="Desktop - Giant" data-highlight="true" href={previous ? `/thoughts/${previous.slug}` : "/thoughts"} tabIndex={0} data-fx-hover-variant="framer-dKOTV" prefetch>
                    <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                    <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        PREVIOUS
                      </p>
                    </div>
                    <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        PREVIOUS
                      </p>
                    </div>
                    <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        PREVIOUS
                      </p>
                    </div>
                  </Link>
                </div>
                <div className="ssr-variant hidden-1guz46k hidden-ziyve2">
                  <Link className="framer-dKOTV framer-pFnP9 framer-UcQop framer-G6qzp framer-03fD6 framer-1mlbc0u framer-v-x8ggv7 framer-1gd0ypu" data-framer-name="Phone - Giant" data-highlight="true" href={previous ? `/thoughts/${previous.slug}` : "/thoughts"} tabIndex={0} data-fx-hover-variant="framer-dKOTV" prefetch>
                    <div className="framer-164s1ik" data-framer-name="BG" style={{"backgroundColor":"var(--token-ad741aa5-5ed6-441a-b861-c3983771b2de, rgb(129, 255, 40))"}} />
                    <div className="framer-1jld5fx" data-framer-name="Placeholder" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","opacity":"0","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        PREVIOUS
                      </p>
                    </div>
                    <div className="framer-oypfqe" data-framer-name="Visible" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        PREVIOUS
                      </p>
                    </div>
                    <div className="framer-1nkydln" data-framer-name="Hover" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--variable-reference-qaRHoh67b-xYbbvd2jV)","--framer-paragraph-spacing":"0px","--variable-reference-qaRHoh67b-xYbbvd2jV":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","transform":"none"}}>
                      <p className="framer-text framer-styles-preset-mt8van" data-styles-preset="J8zCIw9Gf" dir="auto" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--variable-reference-qaRHoh67b-xYbbvd2jV))"}}>
                        PREVIOUS
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
              <div className="framer-lmuuvl hidden-1wiy2vc" data-framer-name="Wrapper">
                <div className="framer-msaoqh" data-framer-name="Previous Title" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                  <p className="framer-text framer-styles-preset-3a9vmu" data-styles-preset="kTHXGFTYc" style={{"--framer-text-alignment":"left","--framer-text-color":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))"}}>
                    {previous?.title ?? ""}
                  </p>
                </div>
                <div className="framer-1ocin2a" data-framer-name="Author Wrapper">
                  <div className="framer-12z9y5l" data-framer-name="By" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                      by
                    </p>
                  </div>
                  <div className="framer-1ftzp0h" data-framer-name="Author" data-framer-component-type="RichTextContainer" style={{"transform":"none"}}>
                    <p className="framer-text framer-styles-preset-1lgrj9v" data-styles-preset="xrI7j3dG1" style={{"--framer-text-color":"var(--token-d3d628a9-b553-48a8-9b02-dfd6c180b3de, rgb(110, 110, 110))"}}>
                      {previous?.author.name ?? ""}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
