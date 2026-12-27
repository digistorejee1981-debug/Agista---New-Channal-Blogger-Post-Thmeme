export const BLOGGER_XML_TEMPLATE = `<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE html>
<html b:version='2' class='v2' expr:dir='data:blog.languageDirection' lang='en' xmlns='http://www.w3.org/1999/xhtml' xmlns:b='http://www.google.com/2005/gml/b' xmlns:data='http://www.google.com/2005/gml/data' xmlns:expr='http://www.google.com/2005/gml/expr'>
<head>
  <meta charset='UTF-8'/>
  <meta content='width=device-width, initial-scale=1.0' name='viewport'/>
  <b:include data='blog' name='all-head-content'/>

  <!-- SEO Title and OpenGraph Tags -->
  <b:if cond='data:blog.pageType == &quot;index&quot;'>
    <title><data:blog.pageTitle/> &#8212; Ideas, Inspiration &amp; Business Insights</title>
  <b:else/>
    <title><data:blog.pageName/> | <data:blog.title/></title>
  </b:if>
  <meta expr:content='data:blog.metaDescription' name='description'/>
  <meta expr:content='data:blog.pageName' property='og:title'/>
  <meta expr:content='data:blog.canonicalUrl' property='og:url'/>
  <meta content='website' property='og:type'/>

  <!-- Google Fonts: Playfair Display and Plus Jakarta Sans -->
  <link href='https://fonts.googleapis.com' rel='preconnect'/>
  <link crossorigin='crossorigin' href='https://fonts.gstatic.com' rel='preconnect'/>
  <link href='https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap' rel='stylesheet'/>

  <b:skin><![CDATA[
/*
------------------------------------------------------------------
Blogger Template Style
Name:         AGISTA - Modern Professional Business & Magazine Theme
Version:      2.0.0
Author:       AGISTA Editorial Systems
License:      Commercial / Free Distribution with Attribution
------------------------------------------------------------------

<Group description="Brand Colors" selector="body">
  <Variable name="primary.blue" description="Primary Royal Blue" type="color" default="#174EA6" value="#174EA6"/>
  <Variable name="secondary.navy" description="Secondary Deep Navy" type="color" default="#101D35" value="#101D35"/>
  <Variable name="accent.gold" description="Accent Golden Yellow" type="color" default="#F5B942" value="#F5B942"/>
  <Variable name="body.bg" description="Page Background" type="color" default="#F5F7FA" value="#F5F7FA"/>
  <Variable name="content.bg" description="Content Card Background" type="color" default="#FFFFFF" value="#FFFFFF"/>
  <Variable name="text.color" description="Primary Text Charcoal" type="color" default="#252B36" value="#252B36"/>
  <Variable name="muted.color" description="Secondary Muted Text" type="color" default="#5A6475" value="#5A6475"/>
  <Variable name="border.color" description="Subtle Hairline Border" type="color" default="#E2E7EF" value="#E2E7EF"/>
</Group>
*/

*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background-color: $(body.bg);
  color: $(text.color);
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}
a { color: $(primary.blue); text-decoration: none; transition: color .2s ease; }
a:hover { color: $(secondary.navy); }
img { max-width: 100%; height: auto; display: block; }
h1, h2, h3, .font-serif { font-family: 'Playfair Display', Georgia, serif; }

.ag-container { max-width: 1240px; margin: 0 auto; padding: 0 20px; }

/* Top News Ticker */
.ag-topbar { background: $(secondary.navy); color: #E8EDF5; font-size: 13px; border-bottom: 1px solid rgba(255,255,255,.08); }
.ag-topbar-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; height: 42px; }
.ag-ticker-badge { background: $(accent.gold); color: $(secondary.navy); font-weight: 700; font-size: 11px; letter-spacing: .04em; padding: 3px 10px; border-radius: 3px; white-space: nowrap; }
.ag-ticker-wrap { flex: 1; overflow: hidden; white-space: nowrap; }
.ag-ticker-track { display: inline-block; animation: agTicker 34s linear infinite; }
.ag-ticker-wrap:hover .ag-ticker-track { animation-play-state: paused; }
.ag-ticker-item { display: inline-block; margin-right: 40px; color: #E2E8F0; }
.ag-ticker-item:hover { color: $(accent.gold); }
@keyframes agTicker { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
.ag-social-top { display: flex; align-items: center; gap: 14px; }
.ag-social-top a { color: #CBD5E1; font-size: 12px; font-weight: 600; }
.ag-social-top a:hover { color: $(accent.gold); }

/* Header Masthead */
.ag-header { background: $(content.bg); border-bottom: 1px solid $(border.color); padding: 24px 0; }
.ag-header-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; }
.ag-logo h1, .ag-logo .site-title { margin: 0; font-family: 'Playfair Display', Georgia, serif; font-size: 38px; font-weight: 700; letter-spacing: -0.02em; color: $(secondary.navy); line-height: 1; }
.ag-logo h1 a, .ag-logo .site-title a { color: $(secondary.navy); }
.ag-tagline { margin: 6px 0 0; font-size: 13px; color: $(muted.color); letter-spacing: .02em; }
.ag-search-form { display: flex; border: 1px solid $(border.color); border-radius: 6px; overflow: hidden; background: $(body.bg); min-width: 280px; }
.ag-search-form input { border: 0; background: transparent; padding: 10px 14px; flex: 1; font-size: 14px; color: $(text.color); outline: none; }
.ag-search-form button { border: 0; background: $(primary.blue); color: #fff; font-weight: 600; font-size: 13px; padding: 0 18px; cursor: pointer; transition: background .2s; }
.ag-search-form button:hover { background: $(secondary.navy); }

/* Sticky Navigation Bar */
.ag-nav-wrap { background: $(secondary.navy); position: sticky; top: 0; z-index: 900; box-shadow: 0 4px 18px rgba(16,29,53,.14); }
.ag-nav { display: flex; align-items: center; justify-content: space-between; }
.ag-menu { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; align-items: center; }
.ag-menu li { position: relative; }
.ag-menu > li > a { display: block; padding: 14px 16px; color: #F1F5F9; font-size: 14px; font-weight: 500; white-space: nowrap; }
.ag-menu > li > a:hover { color: $(accent.gold); }
.ag-menu .dropdown { position: absolute; top: 100%; left: 0; min-width: 210px; background: #fff; border: 1px solid $(border.color); border-radius: 0 0 6px 6px; box-shadow: 0 12px 28px rgba(16,29,53,.12); list-style: none; padding: 6px 0; margin: 0; opacity: 0; visibility: hidden; transform: translateY(6px); transition: all .2s ease; }
.ag-menu li:hover > .dropdown { opacity: 1; visibility: visible; transform: translateY(0); }
.ag-menu .dropdown a { display: block; padding: 9px 16px; color: $(text.color); font-size: 13.5px; }
.ag-menu .dropdown a:hover { background: $(body.bg); color: $(primary.blue); }
.ag-menu-toggle { display: none; background: none; border: 0; color: #fff; font-size: 14px; font-weight: 600; padding: 14px 0; cursor: pointer; }

/* Main 2-Column Magazine Layout */
.ag-layout { display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 36px; padding: 36px 0 60px; }

/* Featured Hero Slider */
.ag-slider { position: relative; overflow: hidden; border-radius: 8px; background: $(secondary.navy); aspect-ratio: 16/7.2; margin-bottom: 36px; }
.ag-slide { position: absolute; inset: 0; opacity: 0; transition: opacity .65s ease; }
.ag-slide.active { opacity: 1; z-index: 2; }
.ag-slide img { width: 100%; height: 100%; object-fit: cover; }
.ag-slide-scrim { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(16,29,53,.92) 0%, rgba(16,29,53,.55) 55%, rgba(16,29,53,.15) 100%); display: flex; flex-direction: column; justify-content: flex-end; padding: 40px; }
.ag-slide-meta { color: $(accent.gold); font-size: 12px; font-weight: 600; margin-bottom: 10px; }
.ag-slide-title { margin: 0 0 12px; color: #fff; font-size: clamp(26px, 3vw, 40px); line-height: 1.18; max-width: 680px; }
.ag-slide-desc { color: #E2E8F0; font-size: 15px; max-width: 560px; margin: 0 0 20px; }
.ag-btn { display: inline-block; background: $(accent.gold); color: $(secondary.navy); font-weight: 700; font-size: 13px; padding: 10px 20px; border-radius: 5px; }
.ag-btn:hover { background: #fff; color: $(secondary.navy); }
.ag-slider-arrow { position: absolute; top: 50%; transform: translateY(-50%); z-index: 5; background: rgba(16,29,53,.72); color: #fff; border: 1px solid rgba(255,255,255,.2); width: 40px; height: 40px; border-radius: 50%; cursor: pointer; font-size: 18px; }
.ag-slider-prev { left: 16px; }
.ag-slider-next { right: 16px; }

/* Post Cards & Grid */
.ag-section-head { display: flex; align-items: baseline; justify-content: space-between; border-bottom: 1px solid $(border.color); padding-bottom: 10px; margin-bottom: 24px; }
.ag-section-head h2 { margin: 0; font-size: 24px; color: $(secondary.navy); }
.ag-post-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
.ag-card { background: $(content.bg); border: 1px solid $(border.color); border-radius: 8px; overflow: hidden; transition: transform .25s ease, box-shadow .25s ease; }
.ag-card:hover { transform: translateY(-3px); box-shadow: 0 12px 26px rgba(16,29,53,.08); }
.ag-card-media { aspect-ratio: 4/2.6; overflow: hidden; background: #E9EEF5; }
.ag-card-media img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
.ag-card:hover .ag-card-media img { transform: scale(1.045); }
.ag-card-body { padding: 20px; }
.ag-meta { font-size: 12px; color: $(muted.color); margin-bottom: 8px; }
.ag-card-title { margin: 0 0 10px; font-size: 20px; line-height: 1.3; color: $(secondary.navy); }
.ag-card-title a { color: inherit; }
.ag-card-title a:hover { color: $(primary.blue); }
.ag-card-excerpt { font-size: 14px; color: $(muted.color); margin: 0 0 14px; }
.ag-read-more { font-size: 13px; font-weight: 600; color: $(primary.blue); }

/* Individual Post Page */
.ag-article { background: $(content.bg); border: 1px solid $(border.color); border-radius: 8px; padding: 40px; }
.ag-breadcrumb { font-size: 12.5px; color: $(muted.color); margin-bottom: 18px; }
.ag-article-title { font-size: clamp(28px, 3.2vw, 42px); line-height: 1.18; color: $(secondary.navy); margin: 0 0 14px; }
.ag-article-body { max-width: 72ch; font-size: 16.5px; line-height: 1.8; color: $(text.color); }
.ag-article-body p:first-of-type::first-letter { font-family: 'Playfair Display', Georgia, serif; font-size: 3.2em; float: left; line-height: .85; margin: 4px 10px 0 0; font-weight: 700; color: $(secondary.navy); }
.ag-toc { background: $(body.bg); border: 1px solid $(border.color); border-radius: 6px; padding: 18px 22px; margin: 24px 0; }
.ag-toc strong { display: block; margin-bottom: 8px; font-size: 14px; color: $(secondary.navy); }
.ag-toc ul { margin: 0; padding-left: 18px; font-size: 14px; }

/* Sidebar Widgets */
.ag-sidebar .widget { background: $(content.bg); border: 1px solid $(border.color); border-radius: 8px; padding: 22px; margin-bottom: 24px; }
.ag-sidebar .widget h2, .ag-sidebar .widget .title { margin: 0 0 16px; font-family: 'Playfair Display', Georgia, serif; font-size: 19px; color: $(secondary.navy); padding-bottom: 10px; border-bottom: 1px solid $(border.color); }
.ag-sidebar .PopularPosts ul, .ag-sidebar .Label ul, .ag-sidebar .BlogArchive ul { list-style: none; padding: 0; margin: 0; }
.ag-sidebar .PopularPosts li { display: flex; gap: 12px; padding: 12px 0; border-bottom: 1px solid $(border.color); }
.ag-sidebar .PopularPosts li:last-child { border-bottom: 0; padding-bottom: 0; }
.ag-sidebar .PopularPosts img { width: 72px; height: 56px; object-fit: cover; border-radius: 5px; flex-shrink: 0; }
.ag-sidebar .Label li { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid $(border.color); font-size: 14px; }
.ag-newsletter { background: $(secondary.navy) !important; color: #fff; border-color: $(secondary.navy) !important; }
.ag-newsletter h2 { color: #fff !important; border-color: rgba(255,255,255,.15) !important; }
.ag-newsletter input[type='email'] { width: 100%; padding: 11px 13px; border-radius: 5px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.08); color: #fff; margin-bottom: 10px; }
.ag-newsletter button { width: 100%; padding: 11px; border: 0; border-radius: 5px; background: $(accent.gold); color: $(secondary.navy); font-weight: 700; cursor: pointer; }

/* Pagination */
.blog-pager { display: flex; justify-content: space-between; margin-top: 32px; padding-top: 20px; border-top: 1px solid $(border.color); }
.blog-pager a { background: $(content.bg); border: 1px solid $(border.color); color: $(secondary.navy); padding: 10px 18px; border-radius: 6px; font-weight: 600; font-size: 13.5px; }
.blog-pager a:hover { background: $(primary.blue); color: #fff; border-color: $(primary.blue); }

/* Multi-Column Footer */
.ag-footer { background: $(secondary.navy); color: #CBD5E1; padding: 54px 0 24px; margin-top: 40px; }
.ag-footer-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1.2fr; gap: 36px; padding-bottom: 36px; border-bottom: 1px solid rgba(255,255,255,.1); }
.ag-footer h3 { color: #fff; font-size: 18px; margin: 0 0 16px; }
.ag-footer ul { list-style: none; padding: 0; margin: 0; }
.ag-footer li { margin-bottom: 9px; font-size: 14px; }
.ag-footer a { color: #CBD5E1; }
.ag-footer a:hover { color: $(accent.gold); }
.ag-footer-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; padding-top: 22px; font-size: 13px; color: #94A3B8; }

/* Responsive Breakpoints */
@media (max-width: 1024px) {
  .ag-layout { grid-template-columns: 1fr; }
  .ag-footer-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .ag-menu-toggle { display: block; }
  .ag-menu { display: none; width: 100%; flex-direction: column; align-items: flex-start; }
  .ag-menu.open { display: flex; }
  .ag-post-grid { grid-template-columns: 1fr; }
  .ag-footer-grid { grid-template-columns: 1fr; }
  .ag-article { padding: 24px; }
  .ag-social-top { display: none; }
}
  ]]></b:skin>
</head>
<body>

  <!-- 1. Top Breaking News Ticker and Social Bar -->
  <div class='ag-topbar'>
    <div class='ag-container ag-topbar-inner'>
      <span class='ag-ticker-badge'>Latest News</span>
      <div class='ag-ticker-wrap'>
        <b:section class='ticker-section' id='ag-ticker' maxwidgets='1' showaddelement='yes'>
          <b:widget id='HTML10' locked='false' title='News Ticker Feed' type='HTML' version='1'>
            <b:includable id='main'>
              <div class='ag-ticker-track' id='agTickerTrack'>
                <a class='ag-ticker-item' href='#'>Rethinking Boardroom Strategy for Durable Growth in 2027</a>
                <a class='ag-ticker-item' href='#'>Capital Discipline and Cash Flow Visibility in Mature Markets</a>
                <a class='ag-ticker-item' href='#'>Designing Resilient Enterprise Technology Architecture at Scale</a>
                <a class='ag-ticker-item' href='#'>Trust-First Content Strategy: Winning Search Without Clickbait</a>
              </div>
            </b:includable>
          </b:widget>
        </b:section>
      </div>
      <div class='ag-social-top'>
        <a href='https://facebook.com' rel='noopener noreferrer' target='_blank'>FB</a>
        <a href='https://instagram.com' rel='noopener noreferrer' target='_blank'>IG</a>
        <a href='https://youtube.com' rel='noopener noreferrer' target='_blank'>YT</a>
        <a href='https://x.com' rel='noopener noreferrer' target='_blank'>X</a>
        <a href='https://linkedin.com' rel='noopener noreferrer' target='_blank'>IN</a>
      </div>
    </div>
  </div>

  <!-- 2. Brand Masthead Header and Functional Search -->
  <header class='ag-header'>
    <div class='ag-container ag-header-inner'>
      <b:section class='header-section' id='ag-header' maxwidgets='1' showaddelement='no'>
        <b:widget id='Header1' locked='true' title='AGISTA (Header)' type='Header' version='1'>
          <b:includable id='main'>
            <div class='ag-logo'>
              <b:if cond='data:useImage'>
                <a expr:href='data:blog.homepageUrl'><img expr:alt='data:title' expr:src='data:sourceUrl'/></a>
              <b:else/>
                <h1 class='site-title'><a expr:href='data:blog.homepageUrl'><data:title/></a></h1>
                <p class='ag-tagline'><b:if cond='data:description'><data:description/><b:else/>Ideas, Inspiration &amp; Business Insights</b:if></p>
              </b:if>
            </div>
          </b:includable>
        </b:widget>
      </b:section>

      <b:section class='search-section' id='ag-search' maxwidgets='1' showaddelement='no'>
        <b:widget id='BlogSearch1' locked='false' title='Search Articles' type='BlogSearch' version='1'>
          <b:includable id='main'>
            <form class='ag-search-form' expr:action='data:blog.searchUrl' method='get' role='search'>
              <input aria-label='Search articles' autocomplete='off' name='q' placeholder='Search business insights...' type='search'/>
              <button type='submit'>Search</button>
            </form>
          </b:includable>
        </b:widget>
      </b:section>
    </div>
  </header>

  <!-- 3. Sticky Navigation Bar with Dropdowns -->
  <nav class='ag-nav-wrap' aria-label='Primary Navigation'>
    <div class='ag-container ag-nav'>
      <button class='ag-menu-toggle' id='agMenuToggle' type='button'>Menu &#9776;</button>
      <ul class='ag-menu' id='agMainMenu'>
        <li><a expr:href='data:blog.homepageUrl'>Home</a></li>
        <li><a href='/p/about-us.html'>About Us</a></li>
        <li>
          <a href='/search/label/Business'>Business &#9662;</a>
          <ul class='dropdown'>
            <li><a href='/search/label/Strategy'>Strategy</a></li>
            <li><a href='/search/label/Leadership'>Leadership</a></li>
            <li><a href='/search/label/Operations'>Operations</a></li>
          </ul>
        </li>
        <li>
          <a href='/search/label/Technology'>Technology &#9662;</a>
          <ul class='dropdown'>
            <li><a href='/search/label/Cloud'>Cloud &amp; Architecture</a></li>
            <li><a href='/search/label/Security'>Security &amp; Governance</a></li>
          </ul>
        </li>
        <li><a href='/search/label/Lifestyle'>Lifestyle</a></li>
        <li>
          <a href='/search/label/Finance'>Finance &#9662;</a>
          <ul class='dropdown'>
            <li><a href='/search/label/Corporate%20Finance'>Corporate Finance</a></li>
            <li><a href='/search/label/Capital%20Allocation'>Capital Allocation</a></li>
          </ul>
        </li>
        <li><a href='/search/label/Digital%20Marketing'>Digital Marketing</a></li>
        <li><a href='/search/label/Tutorials'>Tutorials</a></li>
        <li><a href='/p/contact-us.html'>Contact Us</a></li>
      </ul>
    </div>
  </nav>

  <!-- 4. Main Content Container -->
  <div class='ag-container'>
    <b:if cond='data:blog.url == data:blog.homepageUrl'>
      <b:section class='slider-section' id='ag-featured-slider' maxwidgets='1' showaddelement='yes'>
        <b:widget id='FeaturedPost1' locked='false' title='Featured Slider' type='FeaturedPost' version='1'>
          <b:includable id='main'>
            <div class='ag-slider' id='agSlider'>
              <div class='ag-slide active'>
                <b:if cond='data:postFirstImage'>
                  <img expr:alt='data:postTitle' expr:src='data:postFirstImage'/>
                </b:if>
                <div class='ag-slide-scrim'>
                  <div class='ag-slide-meta'>Featured Report &#183; <data:blog.title/></div>
                  <h2 class='ag-slide-title'><data:postTitle/></h2>
                  <p class='ag-slide-desc'><data:postSummary/></p>
                  <div><a class='ag-btn' expr:href='data:postUrl'>Read More</a></div>
                </div>
              </div>
              <button aria-label='Previous Slide' class='ag-slider-arrow ag-slider-prev' id='agPrevSlide' type='button'>&#8249;</button>
              <button aria-label='Next Slide' class='ag-slider-arrow ag-slider-next' id='agNextSlide' type='button'>&#8250;</button>
            </div>
          </b:includable>
        </b:widget>
      </b:section>
    </b:if>

    <div class='ag-layout'>
      <!-- Main Blog Posts Feed / Article View -->
      <main id='main-content'>
        <b:section class='main-posts' id='ag-main' showaddelement='no'>
          <b:widget id='Blog1' locked='true' title='Blog Posts' type='Blog' version='1'>
            <b:includable id='main' var='top'>
              <b:if cond='data:blog.pageType == &quot;index&quot;'>
                <div class='ag-section-head'>
                  <h2>Latest Articles</h2>
                </div>
                <div class='ag-post-grid'>
                  <b:loop values='data:posts' var='post'>
                    <article class='ag-card'>
                      <b:if cond='data:post.firstImageUrl'>
                        <div class='ag-card-media'>
                          <a expr:href='data:post.url'>
                            <img expr:alt='data:post.title' expr:src='data:post.firstImageUrl' loading='lazy'/>
                          </a>
                        </div>
                      </b:if>
                      <div class='ag-card-body'>
                        <div class='ag-meta'>
                          <b:if cond='data:post.labels'><data:post.labels.first.name/> &#183; </b:if>
                          <data:post.dateHeader/> &#183; <data:post.author/>
                        </div>
                        <h3 class='ag-card-title'><a expr:href='data:post.url'><data:post.title/></a></h3>
                        <p class='ag-card-excerpt'><data:post.snippet/></p>
                        <a class='ag-read-more' expr:href='data:post.url'>Read More &#8594;</a>
                      </div>
                    </article>
                  </b:loop>
                </div>
                <b:include name='nextprev'/>
              <b:else/>
                <b:loop values='data:posts' var='post'>
                  <article class='ag-article'>
                    <nav aria-label='Breadcrumb' class='ag-breadcrumb'>
                      <a expr:href='data:blog.homepageUrl'>Home</a> /
                      <b:if cond='data:post.labels'>
                        <a expr:href='data:post.labels.first.url'><data:post.labels.first.name/></a> /
                      </b:if>
                      <span><data:post.title/></span>
                    </nav>
                    <h1 class='ag-article-title'><data:post.title/></h1>
                    <div class='ag-meta' style='margin-bottom:24px;'>
                      By <strong><data:post.author/></strong> &#183; <data:post.dateHeader/>
                    </div>
                    <div class='ag-toc' id='agPostToc'>
                      <strong>Table of Contents</strong>
                      <ul id='agTocList'></ul>
                    </div>
                    <div class='ag-article-body' id='agArticleBody'>
                      <data:post.body/>
                    </div>
                    <b:include data='post' name='comments'/>
                  </article>
                </b:loop>
              </b:if>
            </b:includable>

            <b:includable id='nextprev'>
              <div class='blog-pager' id='blog-pager'>
                <b:if cond='data:newerPageUrl'>
                  <a class='blog-pager-newer-link' expr:href='data:newerPageUrl'>&#8592; Newer Posts</a>
                </b:if>
                <b:if cond='data:olderPageUrl'>
                  <a class='blog-pager-older-link' expr:href='data:olderPageUrl'>Older Posts &#8594;</a>
                </b:if>
              </div>
            </b:includable>

            <b:includable id='comments' var='post'>
              <section class='comments' id='comments' style='margin-top:40px;padding-top:24px;border-top:1px solid #E2E7EF;'>
                <h3>Reader Discussion (<data:post.numComments/>)</h3>
                <b:if cond='data:post.allowNewComments'>
                  <iframe allowtransparency='true' class='blogger-iframe-colorize blogger-comment-from-post' expr:src='data:post.commentFormIframeSrc' frameborder='0' height='260' id='comment-editor' name='comment-editor' style='width:100%;border:0;' width='100%'/>
                </b:if>
              </section>
            </b:includable>
          </b:widget>
        </b:section>
      </main>

      <!-- 5. Right Sidebar Widgets -->
      <aside class='ag-sidebar'>
        <b:section class='sidebar-widgets' id='ag-sidebar' showaddelement='yes'>
          <b:widget id='PopularPosts1' locked='false' title='Popular Posts' type='PopularPosts' version='1'>
            <b:includable id='main'>
              <h2><data:title/></h2>
              <ul>
                <b:loop values='data:posts' var='post'>
                  <li>
                    <b:if cond='data:post.thumbnail'>
                      <img expr:alt='data:post.title' expr:src='data:post.thumbnail'/>
                    </b:if>
                    <div>
                      <a expr:href='data:post.href' style='font-weight:600;color:#101D35;font-size:14px;line-height:1.35;display:block;'><data:post.title/></a>
                    </div>
                  </li>
                </b:loop>
              </ul>
            </b:includable>
          </b:widget>

          <b:widget id='HTML20' locked='false' title='Newsletter Briefing' type='HTML' version='1'>
            <b:includable id='main'>
              <div class='ag-newsletter widget'>
                <h2>Executive Briefing</h2>
                <p style='font-size:13.5px;color:#CBD5E1;margin:0 0 14px;'>Weekly business insights, capital strategy, and digital marketing analysis delivered every Tuesday.</p>
                <form onsubmit='alert(&quot;Thank you for subscribing to AGISTA!&quot;);return false;'>
                  <input placeholder='you@company.com' required='required' type='email'/>
                  <button type='submit'>Subscribe</button>
                </form>
              </div>
            </b:includable>
          </b:widget>

          <b:widget id='Label1' locked='false' title='Categories' type='Label' version='1'>
            <b:includable id='main'>
              <h2><data:title/></h2>
              <ul>
                <b:loop values='data:labels' var='label'>
                  <li>
                    <a expr:href='data:label.url'><data:label.name/></a>
                    <span style='color:#5A6475;font-size:12px;'>(<data:label.count/>)</span>
                  </li>
                </b:loop>
              </ul>
            </b:includable>
          </b:widget>

          <b:widget id='BlogArchive1' locked='false' title='Blog Archive' type='BlogArchive' version='1'>
            <b:includable id='main'>
              <h2><data:title/></h2>
              <ul>
                <b:loop values='data:data' var='interval'>
                  <li><a expr:href='data:interval.url'><data:interval.name/></a> (<data:interval.post-count/>)</li>
                </b:loop>
              </ul>
            </b:includable>
          </b:widget>

          <b:widget id='HTML30' locked='false' title='Advertisement Space' type='HTML' version='1'>
            <b:includable id='main'>
              <div style='background:#F5F7FA;border:1px dashed #CBD5E1;border-radius:6px;padding:36px 20px;text-align:center;color:#5A6475;font-size:13px;'>
                <strong style='display:block;color:#101D35;margin-bottom:4px;'>Partner Sponsorship</strong>
                300 &#215; 250 Editorial Banner Slot
              </div>
            </b:includable>
          </b:widget>
        </b:section>
      </aside>
    </div>
  </div>

  <!-- 6. Multi-Column Footer -->
  <footer class='ag-footer'>
    <div class='ag-container'>
      <div class='ag-footer-grid'>
        <div>
          <h3>AGISTA</h3>
          <p style='font-size:14px;line-height:1.65;color:#CBD5E1;'>Ideas, Inspiration &amp; Business Insights. A modern publication covering corporate strategy, enterprise technology, finance, and digital growth.</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <ul>
            <li><a expr:href='data:blog.homepageUrl'>Home</a></li>
            <li><a href='/p/about-us.html'>About Us</a></li>
            <li><a href='/p/contact-us.html'>Contact Us</a></li>
            <li><a href='/p/privacy-policy.html'>Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h3>Popular Categories</h3>
          <ul>
            <li><a href='/search/label/Business'>Business</a></li>
            <li><a href='/search/label/Technology'>Technology</a></li>
            <li><a href='/search/label/Finance'>Finance</a></li>
            <li><a href='/search/label/Digital%20Marketing'>Digital Marketing</a></li>
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <p style='font-size:14px;color:#CBD5E1;margin:0 0 8px;'>editorial@agista-magazine.com</p>
          <p style='font-size:14px;color:#CBD5E1;margin:0;'>24 Bishopsgate, London EC2N 4BQ</p>
        </div>
      </div>
      <div class='ag-footer-bottom'>
        <span>&#169; 2026 AGISTA. All rights reserved.</span>
        <div>
          <a href='/p/privacy-policy.html'>Privacy Policy</a> &#183;
          <a href='/p/disclaimer.html'>Disclaimer</a> &#183;
          <a href='/p/terms-and-conditions.html'>Terms &amp; Conditions</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- Lightweight Vanilla JS for Mobile Menu, Table of Contents and Slider -->
  <script type='text/javascript'>
  //<![CDATA[
  (function() {
    var toggle = document.getElementById('agMenuToggle');
    var menu = document.getElementById('agMainMenu');
    if (toggle && menu) {
      toggle.addEventListener('click', function() {
        menu.classList.toggle('open');
      });
    }

    // Build dynamic Table of Contents for individual posts
    var body = document.getElementById('agArticleBody');
    var tocList = document.getElementById('agTocList');
    var tocBox = document.getElementById('agPostToc');
    if (body && tocList && tocBox) {
      var headings = body.querySelectorAll('h2, h3');
      if (headings.length === 0) {
        tocBox.style.display = 'none';
      } else {
        for (var i = 0; i < headings.length; i++) {
          var id = 'section-' + (i + 1);
          headings[i].setAttribute('id', id);
          var li = document.createElement('li');
          var a = document.createElement('a');
          a.href = '#' + id;
          a.textContent = headings[i].textContent;
          li.appendChild(a);
          tocList.appendChild(li);
        }
      }
    }

    // Auto-rotate featured slider
    var slides = document.querySelectorAll('#agSlider .ag-slide');
    var idx = 0;
    function showSlide(n) {
      if (slides.length < 2) return;
      slides[idx].classList.remove('active');
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add('active');
    }
    var prev = document.getElementById('agPrevSlide');
    var next = document.getElementById('agNextSlide');
    if (prev) prev.addEventListener('click', function() { showSlide(idx - 1); });
    if (next) next.addEventListener('click', function() { showSlide(idx + 1); });
    if (slides.length > 1) {
      setInterval(function() { showSlide(idx + 1); }, 6500);
    }
  })();
  //]]>
  </script>
</body>
</html>`;
