/**
 * @file ThoughtsList.tsx
 * @description Thoughts (blog) index — “Thoughts (CMS)” section (all breakpoints).
 * @author ChamathDilshanC
 * @created 2026-12-04
 * @lastModified 2026-12-06
 */

import Link from "next/link";
import { Media } from "@/components/media/Media";
import { Chars } from "@/components/framer/Words";
import type { Article } from "@/content/contracts";
import { formatArticleDate } from "@/content/posts";
import { articleImage, toImage } from "@/content/site";
import { optimizedImage } from "@/lib/media";

/**
 * Thoughts (blog) index — “Thoughts (CMS)” section (all breakpoints).
 *
 * Faithful port of the original markup for every breakpoint (`ssr-variant`
 * wrappers are shown / hidden by `src/styles/framer/breakpoints.css`).
 * Class names are stable hashes styled by the global and per-route
 * stylesheets; `data-fx*` attributes are read by the effects runtime.
 *
 * One row per published article (newest first), each linking to the article.
 * Renders an empty list while the CMS has no articles.
 *
 * @param props.articles - Published articles, newest first.
 * @returns {React.JSX.Element} The rendered markup.
 * @example
 * <ThoughtsList articles={articles} />
 */
export function ThoughtsList({ articles }: { articles: Article[] }): React.JSX.Element {
  return (
    <section className="framer-2mm938" data-framer-name="Thoughts (CMS)">
      {articles.map((a) => (
        <ThoughtCard key={a.slug} a={a} />
      ))}
    </section>
  );
}

/**
 * One article row of the thoughts index, for every breakpoint (the three
 * `ssr-variant` wrappers), filled from the CMS.
 *
 * @param props.a - The article shown.
 * @returns The row markup.
 */
function ThoughtCard({ a }: { a: Article }): React.JSX.Element {
  // The byline photo comes from Profile & branding → avatar portrait. Without
  // one the photo frame is left out, so no broken image or alt text shows.
  const avatar = optimizedImage(toImage(a.author.avatar, a.author.name).src, 640) || undefined;
  return (
    <>
        <div className="ssr-variant hidden-kwz4zx hidden-gg0fzl">
          <Link className="framer-1yongtp framer-13q6bo2" data-framer-name="Content" href={`/thoughts/${a.slug}`} data-fx="framer-1yongtp" prefetch>
            <div className="framer-meu8pa-container">
              <div className="framer-ZmKDJ framer-18X1S framer-SXVPL framer-SS5iy framer-kUAeW framer-pFnP9 framer-xv0sum framer-v-xv0sum" data-framer-name="Desktop" style={{"width":"100%"}}>
                <div className="framer-6a8ijd" data-framer-name="Left">
                  <div className="framer-7skfau" data-framer-name="Top" style={{"opacity":"1","transform":"none"}}>
                    <div className="framer-16a2eii">
                      <div className="framer-jvw05d" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-jvw05d">
                        <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74)))"}}>
                          <time dateTime={a.publishedAt}>
                            {formatArticleDate(a.publishedAt, "long")}
                          </time>
                        </p>
                      </div>
                    </div>
                    <div className="framer-1gxhq9b" data-framer-name="Headline">
                      <div className="framer-1ajqdjx" data-framer-name="Headline" data-framer-component-type="RichTextContainer" style={{"--extracted-a0htzi":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","willChange":"transform","opacity":"0","transform":"translateY(75px)"}} data-fx="framer-1ajqdjx">
                        <h3 className="framer-text framer-styles-preset-4op7i6" data-styles-preset="JJe7Y6neb" style={{"--framer-text-color":"var(--extracted-a0htzi, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          {a.title}
                        </h3>
                      </div>
                      <div className="framer-6xtr5b-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                        </div>
                      </div>
                    </div>
                    <div className="framer-upn1cl" data-framer-name="Subtitle">
                      <div className="framer-16uy42h" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"--extracted-1lwpl3i":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-16uy42h">
                        <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-1lwpl3i, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          <Chars text={a.excerpt} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                        </h5>
                      </div>
                    </div>
                  </div>
                  <div className="framer-1e19ofq" data-framer-name="Bottom">
                    {avatar ? (
                      <div className="framer-c0jsw7" data-framer-name="Photo" style={{"willChange":"transform","opacity":"0","transform":"translateY(21px)"}} data-fx="framer-c0jsw7">
                        <div style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0"}} data-framer-background-image-wrapper="true">
                          <img loading="lazy" decoding="async" width="635" height="800" src={avatar} alt={a.author.name} style={{"display":"block","width":"100%","height":"100%","borderRadius":"inherit","cornerShape":"inherit","objectPosition":"center","objectFit":"cover"}} />
                        </div>
                      </div>
                    ) : null}
                    <div className="framer-iz8yqq" data-framer-name="Author" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-iz8yqq">
                      <div className="framer-vm23aj" data-framer-name="Written by" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          by
                        </p>
                      </div>
                      <div className="framer-c2i7gk" data-framer-name="Author" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          {a.author.name}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="framer-98jdjq" data-framer-name="Image">
                  <div className="framer-jqtiv3-container" data-framer-name="Image" style={{"willChange":"transform","opacity":"1","transform":"scale(1.3)"}} data-fx="framer-jqtiv3-container">
                    <Media
                      autoPlay={true}
                      backgroundColor="var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"
                      caption=""
                      captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"18px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                      captionMaxWidth={250}
                      controls={false}
                      disableHover={false}
                      hoverSettings={{"cursorDelay":true,"effect":"zoom"}}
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
                      subtitle=""
                      subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                      subtitleMaxWidth={250}
                      textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                      transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                      variantId="default"
                      videoSourceType="upload"
                      videoUrl=""
                      image={articleImage(a)}
                    />
                  </div>
                </div>
                <div className="framer-e3hxpk" data-framer-name="Lines">
                  <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-vertical-white.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"10px auto"}} />
                </div>
              </div>
            </div>
          </Link>
        </div>
        <div className="ssr-variant hidden-wrdywn hidden-gg0fzl">
          <Link className="framer-1yongtp framer-13q6bo2" data-framer-name="Content" href={`/thoughts/${a.slug}`} data-fx="framer-1yongtp" prefetch>
            <div className="framer-meu8pa-container">
              <div className="framer-ZmKDJ framer-18X1S framer-SXVPL framer-SS5iy framer-kUAeW framer-pFnP9 framer-xv0sum framer-v-16j8s0n" data-framer-name="Phone" style={{"width":"100%"}}>
                <div className="framer-6a8ijd" data-framer-name="Left">
                  <div className="framer-7skfau" data-framer-name="Top" style={{"willChange":"transform","opacity":"0","transform":"translateY(40px)"}}>
                    <div className="framer-16a2eii">
                      <div className="framer-jvw05d" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-jvw05d">
                        <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74)))"}}>
                          <time dateTime={a.publishedAt}>
                            {formatArticleDate(a.publishedAt, "long")}
                          </time>
                        </p>
                      </div>
                    </div>
                    <div className="framer-1gxhq9b" data-framer-name="Headline">
                      <div className="framer-1ajqdjx" data-framer-name="Headline" data-framer-component-type="RichTextContainer" style={{"--extracted-a0htzi":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","willChange":"transform","opacity":"0","transform":"translateY(75px)"}} data-fx="framer-1ajqdjx">
                        <h3 className="framer-text framer-styles-preset-1oxe2wz" data-styles-preset="y3fVLexys" style={{"--framer-text-color":"var(--extracted-a0htzi, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          {a.title}
                        </h3>
                      </div>
                      <div className="framer-6xtr5b-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                        </div>
                      </div>
                    </div>
                    <div className="framer-upn1cl" data-framer-name="Subtitle">
                      <div className="framer-16uy42h" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"--extracted-1lwpl3i":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-16uy42h">
                        <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-1lwpl3i, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          <Chars text={a.excerpt} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                        </h5>
                      </div>
                    </div>
                  </div>
                  <div className="framer-1e19ofq" data-framer-name="Bottom">
                    {avatar ? (
                      <div className="framer-c0jsw7" data-framer-name="Photo" style={{"willChange":"transform","opacity":"0","transform":"translateY(21px)"}} data-fx="framer-c0jsw7">
                        <div style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0"}} data-framer-background-image-wrapper="true">
                          <img loading="lazy" decoding="async" width="635" height="800" src={avatar} alt={a.author.name} style={{"display":"block","width":"100%","height":"100%","borderRadius":"inherit","cornerShape":"inherit","objectPosition":"center","objectFit":"cover"}} />
                        </div>
                      </div>
                    ) : null}
                    <div className="framer-iz8yqq" data-framer-name="Author" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-iz8yqq">
                      <div className="framer-vm23aj" data-framer-name="Written by" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          by
                        </p>
                      </div>
                      <div className="framer-c2i7gk" data-framer-name="Author" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          {a.author.name}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="framer-b77eh9" data-framer-name="Image Phone">
                    <div className="framer-ml4r6m-container" data-framer-name="Image">
                      <Media
                        autoPlay={true}
                        backgroundColor="var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"
                        caption=""
                        captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"18px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                        captionMaxWidth={250}
                        controls={false}
                        disableHover={true}
                        hoverSettings={{"cursorDelay":true,"effect":"zoom"}}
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
                        subtitle=""
                        subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                        subtitleMaxWidth={250}
                        textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                        transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                        variantId="default"
                        videoSourceType="upload"
                        videoUrl=""
                        image={articleImage(a)}
                      />
                    </div>
                  </div>
                </div>
                <div className="framer-e3hxpk" data-framer-name="Lines">
                  <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-vertical-white.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"10px auto"}} />
                </div>
              </div>
            </div>
          </Link>
        </div>
        <div className="ssr-variant hidden-kwz4zx hidden-wrdywn">
          <Link className="framer-1yongtp framer-13q6bo2" data-framer-name="Content" href={`/thoughts/${a.slug}`} data-fx="framer-1yongtp" prefetch>
            <div className="framer-meu8pa-container">
              <div className="framer-ZmKDJ framer-18X1S framer-SXVPL framer-SS5iy framer-kUAeW framer-pFnP9 framer-xv0sum framer-v-19o2g7z" data-framer-name="Tablet" style={{"width":"100%"}}>
                <div className="framer-6a8ijd" data-framer-name="Left">
                  <div className="framer-7skfau" data-framer-name="Top" style={{"opacity":"1","transform":"none"}}>
                    <div className="framer-16a2eii">
                      <div className="framer-jvw05d" data-framer-name="Date" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-jvw05d">
                        <p className="framer-text framer-styles-preset-xmagph" data-styles-preset="VwfBK25qp" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-d75a04c6-16ee-4d83-b412-3f5471de2e18, rgb(74, 74, 74)))"}}>
                          <time dateTime={a.publishedAt}>
                            {formatArticleDate(a.publishedAt, "long")}
                          </time>
                        </p>
                      </div>
                    </div>
                    <div className="framer-1gxhq9b" data-framer-name="Headline">
                      <div className="framer-1ajqdjx" data-framer-name="Headline" data-framer-component-type="RichTextContainer" style={{"--extracted-a0htzi":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","willChange":"transform","opacity":"0","transform":"translateY(75px)"}} data-fx="framer-1ajqdjx">
                        <h3 className="framer-text framer-styles-preset-4op7i6" data-styles-preset="JJe7Y6neb" style={{"--framer-text-color":"var(--extracted-a0htzi, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          {a.title}
                        </h3>
                      </div>
                      <div className="framer-6xtr5b-container">
                        <div className="framer-rUASS framer-1djmaao framer-v-1djmaao" data-framer-name="Start" data-highlight="true" style={{"height":"100%","width":"100%"}} data-fx-variant={"{\"component\":\"framer-rUASS\",\"visible\":\"framer-v-jkgpt5\",\"obscured\":\"framer-v-1djmaao\",\"threshold\":0.5,\"once\":true}"}>
                          <div className="framer-1dzriyq" data-framer-name="Line" style={{"backgroundColor":"var(--token-f74c6aad-28b7-4fff-9537-7db6f019ed8a, rgb(41, 41, 41))"}} />
                        </div>
                      </div>
                    </div>
                    <div className="framer-upn1cl" data-framer-name="Subtitle">
                      <div className="framer-16uy42h" data-framer-name="Subtitle" data-framer-component-type="RichTextContainer" style={{"--extracted-1lwpl3i":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}} data-fx="framer-16uy42h">
                        <h5 className="framer-text framer-styles-preset-rk70ec" data-styles-preset="PNwByNnFU" style={{"--framer-text-color":"var(--extracted-1lwpl3i, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          <Chars text={a.excerpt} style={{"display":"inline-block","opacity":"0.001","transform":"translateX(0px) translateY(40px) scale(1) rotate(0deg) skewX(0deg) skewY(0deg)"}} />
                        </h5>
                      </div>
                    </div>
                  </div>
                  <div className="framer-1e19ofq" data-framer-name="Bottom">
                    {avatar ? (
                      <div className="framer-c0jsw7" data-framer-name="Photo" style={{"willChange":"transform","opacity":"0","transform":"translateY(21px)"}} data-fx="framer-c0jsw7">
                        <div style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0"}} data-framer-background-image-wrapper="true">
                          <img loading="lazy" decoding="async" width="635" height="800" src={avatar} alt={a.author.name} style={{"display":"block","width":"100%","height":"100%","borderRadius":"inherit","cornerShape":"inherit","objectPosition":"center","objectFit":"cover"}} />
                        </div>
                      </div>
                    ) : null}
                    <div className="framer-iz8yqq" data-framer-name="Author" style={{"willChange":"transform","opacity":"0","transform":"translateY(12px)"}} data-fx="framer-iz8yqq">
                      <div className="framer-vm23aj" data-framer-name="Written by" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          by
                        </p>
                      </div>
                      <div className="framer-c2i7gk" data-framer-name="Author" data-framer-component-type="RichTextContainer" style={{"--extracted-r6o4lv":"var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9))","--framer-paragraph-spacing":"0px","transform":"none"}}>
                        <p className="framer-text framer-styles-preset-8zm55f" data-styles-preset="hZJKF9Fkw" style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-96476ea9-52df-4d47-9e97-81bae250ef70, rgb(5, 6, 9)))"}}>
                          {a.author.name}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="framer-98jdjq" data-framer-name="Image">
                  <div className="framer-jqtiv3-container" data-framer-name="Image" style={{"willChange":"transform","opacity":"1","transform":"scale(1.3)"}} data-fx="framer-jqtiv3-container">
                    <Media
                      autoPlay={true}
                      backgroundColor="var(--token-6f9df1c9-8d24-4186-8718-5fe91df0d106, rgb(242, 242, 242))"
                      caption=""
                      captionFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"18px","fontStyle":"normal","fontWeight":700,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                      captionMaxWidth={250}
                      controls={false}
                      disableHover={false}
                      hoverSettings={{"cursorDelay":true,"effect":"zoom"}}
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
                      subtitle=""
                      subtitleFont={{"fontFamily":"\"Inter\", \"Inter Placeholder\", sans-serif","fontSize":"14px","fontStyle":"normal","fontWeight":600,"letterSpacing":"-0.04em","lineHeight":"1.1em","textAlign":"left"}}
                      subtitleMaxWidth={250}
                      textColor="var(--token-290a161f-30a7-4338-8207-195b2ce73d55, rgb(255, 255, 255))"
                      transition={{"delay":0,"duration":1.8,"ease":[0.08,0.75,0.42,1.02],"type":"tween"}}
                      variantId="default"
                      videoSourceType="upload"
                      videoUrl=""
                      image={articleImage(a)}
                    />
                  </div>
                </div>
                <div className="framer-e3hxpk" data-framer-name="Lines">
                  <div data-framer-background-image-wrapper="true" style={{"position":"absolute","borderRadius":"inherit","cornerShape":"inherit","top":"0","right":"0","bottom":"0","left":"0","backgroundImage":"url(/patterns/line-vertical-white.svg)","backgroundRepeat":"repeat","backgroundPosition":"left top","border":"0","backgroundSize":"10px auto"}} />
                </div>
              </div>
            </div>
          </Link>
        </div>
    </>
  );
}
