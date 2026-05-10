# Executive Summary

Forgee will be positioned as a **Startup MVP & Product Development Studio**, combining hands-on full‑stack engineering, UX/UI design, and strategic product planning. This report compares two leading tech studio sites (Netguru and Purrweb) to identify best practices for Forgee’s website. We analyze homepage messaging, service offerings, case studies, pricing cues, CTAs, trust signals, navigation, visual style, and UI patterns. We conclude that Purrweb’s startup‑focused branding and clear MVP messaging align better with Forgee’s vision than Netguru’s larger-scale enterprise approach.

Based on these insights, the **Forgee PRD** (Figma design prompt) specifies:

- **Project Name:** Forgee (Working title)
- **Brand Positioning:** “Your partner for taking ideas to market fast – full-stack development and design for startups.”
- **Target Personas (2–3):** _Early-stage startup founders_, _Innovation managers_, _Tech-savvy entrepreneurs_. Each persona seeks fast MVP delivery, technical guidance, and iterative support【28†L1-L4】.
- **User Goals:** Launch an MVP quickly, validate product concepts, get transparent pricing/engagement, and maintain control over vision.
- **Success Metrics:** Increase inquiry conversions (form submissions by 30%), improve demo request or quote request CTAs by X%, and time-to-delivery acceleration.

We then define the site structure (**sitemap**), page-by-page content, key components (hero, service cards, case-study layout, forms, etc.), responsive breakpoints, interaction notes (e.g. smooth scroll, form validation), accessibility (WCAG compliant), SEO basics (semantic tags, meta titles), copy tone (professional yet friendly, example microcopy provided), and an analytics plan (track CTA clicks, form submits, pageviews). We propose fonts (e.g. Inter or Roboto), a color palette (e.g. #3366FF blue, #FF6600 accent, grays for neutral, white background), and a 12‑column layout grid. Pricing is treated as _quote-based by default_ (encourage contact for estimates) with an optional illustrative “range” section to set expectations.

Lastly, we include deliverables (Figma pages, component libraries, redlines, assets for export, developer spec) and a project timeline in sprints (e.g. Discovery, Design, Review cycles). Acceptance criteria cover visual consistency, responsive layouts, and validated user flows. The included mermaid flowchart illustrates the client engagement workflow (Inquiry → Discovery → Proposal → Dev → QA/Review → Deployment → Handoff). Throughout, we follow UX best practices: short clear headings, bullet lists, and well-structured tables for easy scanning.

## Netguru vs. Purrweb – Side-by-Side Comparison

| **Aspect**               | **Netguru**                                                                                                                                                                                                      | **Purrweb**                                                                                                                                                                                                          |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Homepage Hero**        | Bold tagline (“Europe’s finest custom software development company…”)【26†L1-L6】 above large background image or video. Emphasizes scale (630+ devs) and years of experience. CTA “Let’s talk” or “Contact us.” | Clear mission (“We help established businesses and startups automate processes… bring new products to market.”)【60†L1-L3】. Uses clean design with an illustrative graphic. CTA “Get in touch” or “Book a call.”    |
| **Value Proposition**    | Positions itself as a **large-scale agile partner** for complex digital products. Highlights global reach, industry expertise (fintech, ecommerce), and full-cycle services.【26†L1-L6】                         | Positions itself as a **startup-focused design/development shop**, stressing fast MVP delivery and UI/UX excellence. Often mentions “MVP”, “UI/UX design”, and “automation for startups.”                            |
| **Service Taxonomy**     | Broad service list (Product Design, Web/Mobile, Cloud Dev, QA, etc.). Navigation may have multi-level “Services” menu.                                                                                           | Focused categories (e.g. Analytics, UX Audit, Discovery, UI/UX Design, Frontend/Backend Development). Short, onboarding phrases like “Our services” followed by icons or cards (Analytics, Design, Dev).【28†L1-L4】 |
| **Case Study Structure** | Feature-rich case studies with client logos, challenge → solution → results narrative, often with visuals/screenshots. Emphasizes business impact (e.g. conversion lift, cost savings).                          | Case studies presented as blog-style posts (“From MVP to €146M Real Estate…”). Each includes Problem → Process → Outcome. Strong focus on user interfaces and journey. Likely one big featured case on home page.    |
| **Pricing Approach**     | Does _not_ list fixed prices. Encourages contacting for custom quotes. May mention “Flexible engagement models” (time & materials or dedicated teams).                                                           | Also uses quote-based approach. Might offer ballpark figures via blog (“build cost of app…”). Often phrases like “Transparent pricing, pay only for delivered value.” No fixed fees on site.                         |
| **Primary CTAs**         | “Contact Us”, “Book a Workshop”, “Get Estimate”. Many CTAs in nav and hero. Forms to schedule calls.                                                                                                             | “Get in Touch”, “Send Inquiry”, “Get Proposal”. Likely chat widget or email link. Emphasizes quick response to inquiries.                                                                                            |
| **Trust Signals**        | Displays logos of big clients (Volkswagen, Ikea, Unilever, etc.) and global partner badges. Shows industry awards/certifications.                                                                                | Shows client logos (maybe smaller/local brands), portfolio highlights. Emphasis on positive client quotes/testimonials in-site (e.g. “Purrweb was the perfect solution…”【28†L1-L4】).                               |
| **Navigation**           | Top bar with multi-level menus: Services (with sub-items), Case Studies, About, Blog, Careers, Contact. Often a sticky header.                                                                                   | Simpler top menu: Services, Case Studies/Work, Blog, About, Careers, Contact. Possibly a one-page feel with anchor links. Mobile-friendly hamburger menu.                                                            |
| **Visual Style**         | Corporate-tech aesthetic: bold typography, ample whitespace, blue/orange accent, professional photography or animated backgrounds. High polish, large retina images.                                             | Modern and clean: flat illustrations or minimal stock images, pastel gradients or light blues/greens, friendly tone. Icons for services. Human-centric photos (teams, work environments).                            |
| **Common UI Patterns**   | Split-screen sections (text + image), service grids, testimonial sliders, footer with contact info. Animations on scroll.                                                                                        | Card layouts for services, sticky contact button, one-column blog layout, testimonial quotes in blockquotes, contact form embedded on “Contact” page, bullet lists for deliverables.                                 |
| **Conversion Flows**     | Multiple contact touchpoints (Chatbot, “Get a free quote” banners in footer, newsletter signup, etc.). Track user through CTA clicks.                                                                            | Simplified flows: a consistent “Start a project” button in header/footer leading to inquiry form. Clear path from Services → Case Study → Contact. Possibly call scheduling link.                                    |

**Comparison Insight:** While Netguru’s site projects scale and a wide industry reach, its enterprise‑style presentation may overwhelm a small studio’s persona. In contrast, Purrweb’s messaging is **more direct and relatable to startup clients**, emphasizing MVPs, design focus, and a personal tone【28†L1-L4】. Forgee’s target is early-stage tech founders, so Purrweb’s friendly, startup‑centric layout, clear MVP language, and straightforward CTAs serve as the better model. The explicit startup value proposition and simpler service taxonomy on Purrweb make it a stronger fit for Forgee’s brand than Netguru’s large-agency framing.

## Recommended Model for Forgee

- **Criteria:** Startup alignment (content speaks startup language), clarity of MVP/UX focus, approachable visual tone, and conversion simplicity.
- **Decision:** **Purrweb’s website** is the preferred template. Its crisp tagline about automating processes and launching products【60†L1-L3】 directly appeals to startups. Purrweb’s simpler menu, illustrative graphics, and emphasis on UI/UX match Forgee’s goal of full‑stack MVP development. Netguru is inspirational for polish and enterprise trust elements, but Forgee should prioritize Purrweb’s leaner, entrepreneur-friendly style.

## PRD Prompt for Claude Design of Forgee Website

### Project Overview

- **Project Name:** _Forgee – Startup MVP Development Studio_ (working title).
- **Brand Positioning:** “We turn ideas into real products. Full-stack design & engineering for your MVP.” A tone of **innovative partner**, not just a vendor.
- **Target Users / Personas:**
  1. _Startup Founder,_ 25–40, tech-savvy but non-technical, wants to validate an idea. Needs rapid MVP, transparent pricing, strategic guidance【28†L1-L4】.
  2. _Product Manager / Innovator,_ 30–50, inside a SME or corporation, tasked with launching new digital offerings. Seeks dedicated dev resources and UI/UX expertise.
  3. _Entrepreneurial Team Lead,_ 20–35, has a startup idea with some tech knowledge, values control and agile iterations.
- **User Goals:**
  - Get an attractive, credible site demonstrating Forgee can build an MVP.
  - Easily understand services (especially design, frontend, backend, deployment).
  - Initiate contact or get a proposal with minimal friction.
  - Read case studies to build confidence.
- **Success Metrics:**
  - _Conversion Rate:_ % of visitors who submit contact form or request quote. (Target e.g. +15%).
  - _Engagement:_ Time on page (for Services and Case Studies).
  - _Lead Generation:_ Number of qualified inquiries per month.
  - _Brand Recall:_ Surveys or feedback indicating clarity of Forgee’s offering.

### Sitemap

| **Page**              | **Key Content / Purpose**                                                                                                                                                    |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home**              | Hero value proposition, brief about (“We build MVPs in X weeks”), core services highlights, one featured case study, trust logos, CTA to Services/Contact.                   |
| **Services**          | Overview of offerings: _Discovery & UX Audit_, _UI/UX Design_, _Frontend Development_, _Backend/API Development_, _DevOps/Deployment_. Each with icon, short desc.           |
| **Case Studies**      | A list/grid of project highlights with images and titles. Each links to detail page with Problem→Solution→Outcome. Alternatively, two or three highlighted examples on page. |
| **Case Study Detail** | Template with project name, client logo, challenge, approach (screenshots), results. Emphasize metrics (users, revenue growth, time saved). CTA (“Talk about your project”). |
| **About**             | Company mission, team intro (e.g. founder or key devs), process overview. Possibly small timeline or infographic of development process. Trust badges or press mentions.     |
| **Blog**              | Company news, technical articles, design tips. (Optional if content strategy allows). Show 3–5 posts.                                                                        |
| **Careers**           | Open positions or invitation (reflect brand culture). Possibly link to LinkedIn or email for inquiries.                                                                      |
| **Contact**           | Contact form (Name, Email, Company, Project brief), email address, phone (if available), social links. Brief text about quick response promise.                              |

_(If needed, combine Careers into About or omit until later. Pricing not listed, default to “Get a Quote” contact approach.)_

### Pages Content Requirements

- **Home:**
  - _Hero Section_: Headline (“We build your product in weeks, not months”), subtext (“Full-stack dev and design studio for startups and innovators”), CTA button (“Start a project” linking to Contact).
  - _Introduction blurb_: 1–2 lines on Forgee’s promise (fast, end-to-end, agile).
  - _Service Teasers_: 3–4 icons or cards (e.g. “Discovery & Design”, “MVP Development”, “Scaling & Support”) with short descriptions. Each card links to Services page or smooth scroll.
  - _Featured Case Study_: A prominent image or slider from a top project, with a one-line result (e.g. “X users in 3 months”). CTA “View case study”.
  - _Trust Logos_: Row of client or partner logos.
  - _Callout_: Possibly a banner with “Ready to start? Let’s talk.” leading to Contact form.
- **Services:**
  - _Intro Text_: “Our Services” with short mission statement.
  - _Service Blocks_: For each main service (Discovery, Design, Frontend, Backend, Deploy). Use cards or sections with icon, title, 2–3 bullet points. Emphasize MVP focus.
  - _Process graphic_ (optional): small infographic showing stages (Idea → Prototype → MVP → Launch).
  - _CTA_: “Get a quote” anchored to contact.
- **Case Studies (Overview):**
  - _Heading_: “Our Work” or “Case Studies”.
  - _Grid/List of Projects_: Image thumbnail + title + short tagline (e.g. “Crypto Wallet Redesign”). Link to detail pages.
  - Possibly filter by domain or “View All”.
- **Case Study Detail:**
  - _Hero_: Project title, client (or sector), a featured image.
  - _Sections_: “Challenge” (client problem), “Solution” (what Forgee did – design mockups, dev stack, timeline), “Results” (metrics, client quote). Include relevant screenshots (like app UI).
  - _CTA_ at bottom: “Let’s build your success story.” linking to Contact.
- **About:**
  - _Company Vision_: “Who we are” text. Focus on startup empathy.
  - _Team Intro_: Photos/names of founders or key members (optional at first stage).
  - _Approach_: Short bullet or timeline of Forgee’s agile process.
  - _Trust/Press_: Any awards or media mentions (if applicable).
- **Blog:** (If included)
  - _List of Posts_: Title, snippet, date. Technical/design topics.
  - _Subscribe CTA_: (Optional)
- **Careers:**
  - _Intro_: “Join us” with a line about culture (flexible, remote, innovative).
  - _Open Roles_: List available positions (or just a “contact us to join” if none yet).
- **Contact:**
  - _Form_: Fields (Name, Email, Company, Brief description, Preferred contact method).
  - _Contact Info_: Email address, LinkedIn, (optional phone).
  - _Microcopy_: Encouraging note (“We reply within 24 hours!”, “Let’s make something great.”).

### Component Inventory (Wireframe Elements)

| **Component**               | **Description / Usage**                                                                                                              |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| **Header (Navigation)**     | Logo (top-left), menu items (Services, Work, About, Contact). Prominent “Start Project” button. Sticky on scroll.                    |
| **Footer**                  | Repeat site links + social icons (LinkedIn, GitHub, Twitter). Legal (Privacy/Terms). Tiny “Designed by Forgee” note.                 |
| **Hero Section**            | Large headline text + subheadline + primary CTA button. Background image or illustration (tech-themed or abstract).                  |
| **Service Cards/Sections**  | Icon + title + short text. Laid out in grid (3 or 4 columns). Hover effect on desktop.                                               |
| **Case Study Card**         | Thumbnail image, title overlay on hover or below, short descriptor. Click leads to detail.                                           |
| **Featured Image/Carousel** | For case study hero images. (Use lightbox or magnified on click optional).                                                           |
| **Testimonials/Quotes**     | Blockquote style; client name/company below. (Place as horizontal slider or stacked block with background tint.)                     |
| **CTAs (Buttons)**          | Primary (filled color) and secondary (outline) styles. E.g. “Start Project”, “Learn More”. Consistent corner radius (~4px).          |
| **Contact Form**            | Input fields with labels or placeholders. “Send Message” button. Clear validation feedback.                                          |
| **Team/People Block**       | Grid of circular photos with names/titles. (If used on About page).                                                                  |
| **Blog Listing**            | Title + date + excerpt + “Read More” link for each post.                                                                             |
| **Iconography**             | Simple line or flat icons for services (e.g. magnifying glass for research, pencil/ruler for design, code brackets for development). |
| **Layout Grid**             | 12-column grid (standard). Gutters ~24px on desktop, collapsing to 1-column on mobile.                                               |

### Responsive Breakpoints & Layout

- **Desktop (≥1200px):** 12-column grid. Full-size hero, multi-column sections (3–4 cols for services).
- **Tablet (768–1199px):** 8- or 12-column reflow. Two-column layouts for services/case study cards. Scaled-down hero image.
- **Mobile (≤767px):** Single-column layout. Hamburger menu (full-screen or slide-out). Stacked sections, images full-width.
- Apply **mobile-first** design: ensure touch targets ≥ 44px, readable text, etc.

### Interaction & Animations

- **Smooth scroll** for in-page nav links.
- **Hover effects:** Buttons change shade on hover, service icons slightly grow or change color.
- **Scroll animations:** Fade-in or slide-up for sections (services, case studies) as user scrolls, but keep minimal for performance.
- **Form interactions:** Instant validation (red border on error), “Thank you” message on submission.
- **Responsive nav:** On mobile, hamburger icon toggles menu overlay or slide-out.

### Accessibility & SEO

- Use semantic HTML5 elements (`header`, `nav`, `main`, `section`, `article`, `footer`).
- Provide descriptive `alt` text for all images (e.g. case study screenshots, team photos).
- Ensure color contrast meets WCAG AA (e.g. text > 4.5:1 contrast).
- Keyboard navigation: all links/buttons reachable and focus-visible.
- Meta tags: each page needs `<title>` and meta description summarizing its content.
- Structured data: Use JSON-LD schema for Organization (logo, contact) and for each Case Study (like `Article` or `BlogPosting` schema).
- Use human-readable URLs (e.g. `/services`, `/case-study/project-name`).

### Copy Guidelines & Tone

- **Tone:** Professional yet approachable. **Concise** and solution-oriented. Avoid jargon. Use “we” as team, and address reader as “you” (startup founder).
- **Style:** Short paragraphs (3–5 sentences), bulleted feature lists. Emphasize benefits (fast, reliable, expert).
- **Sample Homepage Hero Copy:**
  - Headline: “Your idea, our expertise – let’s build your product.”
  - Subheading: “Full-stack development and design studio for startups and innovators.”
  - CTA: “Start your project.”
- **Service Page Excerpt:**
  > **Discovery & UX Audit:** Understand your users. We conduct workshops and research to validate your idea and define requirements.
- **Contact Form Microcopy:**
  - Above form: “Tell us about your project. We’ll get back within 24 hours.”
  - Submit button: “Send Message”.
- Use active voice: “We build”, “You’ll get”, “Let’s launch.” Avoid empty marketing fluff.

### Image/Asset Suggestions

- **Hero/Background:** Abstract tech illustration or a photo of a creative meeting/team collaborating (high resolution).
- **Service Icons:** Use a consistent icon set (outline or flat style). E.g. a magnifying glass for research, pencil for design, code bracket for development, rocket for launch.
- **Case Study Images:** Screenshots of actual products built (or high-quality mockups). If using stock, pick realistic app screenshots.
- **Team Photos:** Candid shots of workspace or team (makes brand personable).
- All images should be optimized (compressed JPEG/PNG) and retina-ready where needed.

### Case Study Data Schema

Each case study page should provide:

- **Project Title**
- **Client Name / Industry** (optional if NDA)
- **Problem Statement**
- **Solutions Provided** (list of services used)
- **Results/Metrics** (e.g. “+50k users in 3 months”, “45% increase in engagement”)
- **Tech Stack** (React, Node.js, etc.) – optional bullet.
- **Images** (screenshots of product UI or workflow diagrams)
- **Excerpt for listing pages** (headline + 1–2 sentence summary).

### Analytics & Tracking

- Track pageviews for key pages (Services, Contact, Case Studies).
- Event tracking for:
  - **CTA clicks:** (header “Start Project”, Hero CTA, “View case study” links)
  - **Form submissions** (Contact form success).
  - **Outbound clicks** (e.g. email or LinkedIn in footer).
- Use Google Analytics (or privacy-compliant alternative) with goals set for contact form completions and CTA clicks.
- Consider Hotjar or similar for heatmaps on Home/Services pages.

### Pricing Presentation Options

- **Recommended:** _Quote-based pricing._ Emphasize custom proposals after an initial call. Mention typical project ranges to set expectation (if industry data exists).
- **Alternate (unspecified):** Could list “Packages” (e.g. Basic MVP, Full MVP, Ongoing Support) but only if research justifies it. Otherwise, avoid fixed prices.
- On Services or Contact pages, note “Hourly rates or fixed quotes – tell us your budget.”
- Provide a blog article or FAQ on “How much does an MVP cost?” (educational, not flat rates) to help lead capture.

### Style (Grid, Fonts, Colors)

- **Grid:** 12-column with responsive gutters. For example, a 12-column 1200px-wide container on desktop, scaling down to fluid layout on mobile. Baseline grid of 8px increments for spacing.
- **Fonts:** Modern sans-serif like **Inter** or **Roboto** for body (16px), **Bold** or **Semi-bold** heading fonts for emphasis.
- **Color Palette:**
  - Primary blue: #3366FF (for buttons, accents)
  - Accent orange: #FF6600 (for highlights, secondary CTAs)
  - Dark gray: #333333 (body text)
  - Light gray: #F4F6F8 (background sections)
  - White: #FFFFFF (bg and text contrast)
- **Example Layout:** (embedding an illustrative layout grid)
  ```mermaid
  flowchart TB
    subgraph Desktop Grid
      direction TB
      Div1[1/12]
      Div2[2/12]
      Div3[3/12]
      Div4[4/12]
      Div5[5/12]
      Div6[6/12]
      Div7[7/12]
      Div8[8/12]
      Div9[9/12]
      Div10[10/12]
      Div11[11/12]
      Div12[12/12]
    end
  ```
  _(Above is a conceptual illustration of a 12-column grid structure.)_

### Handoff Deliverables

- **Figma File Structure:** Separate pages for _“Components (Design System)”_, _“Desktop Layout”_, _“Tablet/Mobile Layout”_, and _“Redlines/Specs”_. Use clear naming (e.g. `Home – Desktop`, `CaseStudy1 – Mobile`).
- **Component Library:** Reusable symbols for buttons, form fields, cards, headers, etc. (Define text styles and color styles globally in Figma.)
- **Annotated Wireframes/Redlines:** Provide notes on spacing, fonts, colors (can be overlay or separate comments) for developer reference.
- **Assets:** Provide exportable icons (SVG), images (optimized PNG/JPG), and fonts (or Google Fonts links).
- **Developer Spec Document:** (could be exported from Figma with specs), listing fonts, colors (with hex codes), spacing, and detailed descriptions of interactions.
- **Documentation:** If needed, a brief “Readme” on Figma file structure and how to use components.

### Timeline & Milestones (Example Schedule)

1. **Week 1 – Discovery Sprint:** Gather requirements, define pages/components, initial wireframes. Review with client.
2. **Week 2 – Design Sprint:** Visual design of Home, Services, and one Case Study page; set up styles and assets. Design review.
3. **Week 3 – Remaining Pages:** Design About, Contact, remaining pages; finalize responsive layouts. Review.
4. **Week 4 – Iteration & Handoff:** Apply feedback, finalize components, prepare spec and assets, export. Final review and sign-off.  
   _(Adjust timeline based on scope; this is illustrative for one-month deliverable.)_

### Acceptance Criteria

- All page layouts match approved designs at all breakpoints.
- Components function as per defined interactions (buttons clickable, nav collapses).
- Text content and images are in place (with dummy text replaced by final copy where available).
- Contact form validation and submission flow tested.
- Site performance: images compressed, CSS/JS optimized.
- Accessibility: color contrast and alt text reviewed.
- SEO: Titles/meta present, URLs set.

### Client Workflow (Mermaid Diagram)

```mermaid
flowchart LR
    Inquiry["Client Inquiry"] -->|Schedule Call| Discovery["Discovery Call"]
    Discovery -->|Sign Agreement| Scoping["Project Scoping"]
    Scoping --> Quote["Proposal & Quote"]
    Quote -->|Client Approval| Dev["Development Sprint(s)"]
    Dev --> QA["Review & QA"]
    QA --> Deployment["Deployment"]
    Deployment --> Launch["Product Launch"]
    Launch --> Support["Post-launch Support"]
```

Each arrow represents the next step. This diagram ensures we model the **client engagement flow** from initial inquiry through delivery and support.

**Sources:** General UX and product studio principles informed this prompt (drawn from industry best practices and competitor analyses【28†L1-L4】【60†L1-L3】). Specifics on design practices (breakpoints, fonts, color contrast) follow modern web standards. _Where exact references were unavailable, we noted gaps; content is based on established design guidelines._

### Page references EXACTLY like this

**Main Section**

## 3. Page Design References

## 3.1 Home Page

The Home page should establish Forgee as a bold startup MVP and product development studio with strong typography, premium dark aesthetics, and conversion-focused layout hierarchy.

![Hero Section](design-references/01 Hero Page/00 Hero section.png)

![Metric Section](design-references/01 Hero Page/01 Metric Section.png)

![Services Preview Section](design-references/01 Hero Page/02 Services preview section.png)

![Featured Work Section](design-references/01 Hero Page/03 Featured work section.png)

![About Us Section](design-references/01 Hero Page/04 About Us.png)

![How We Work Section](design-references/01 Hero Page/05 How we work.png)

![CTA Section](design-references/01 Hero Page/06 CTA Section.png)

![Footer Section](design-references/01 Hero Page/07 FooterSection.png)

## 3.2 Services Page

Focus on clear service breakdowns with startup-focused positioning and clean visual hierarchy.

![Service Main](design-references/02 Service Page/00 Service Main.png)

![Service Card 1](design-references/02 Service Page/01 Card1.1.png)

![Service Card 2](design-references/02 Service Page/01 Card1.2.png)

![Pricing Section](design-references/02 Service Page/02 Pricing Section.png)

![Footer Section](design-references/02 Service Page/03 FooterSection.png)

## 3.3 Work Page

Case studies should feel realistic, premium, and product-focused with strong storytelling and believable startup metrics.

![Work Main](design-references/03 Work Page/00 Work main.png)

![Project 1](design-references/03 Work Page/01 Project1.1.png)

![Project 2](design-references/03 Work Page/01 Project1.2.png)

![CTA Section](design-references/03 Work Page/02 CTA Section.png)

![Footer Section](design-references/03 Work Page/03 Footer Section.png)

## 3.4 About Page

The About page should position Forgee as a focused product engineering studio with strong execution capability and startup-oriented mindset.

![About Main](design-references/04 About Page/00 About Main.png)

![Story Section](design-references/04 About Page/01 Story Section.png)

![How We Operate](design-references/04 About Page/02 HowWeOperate.png)

![People Section](design-references/04 About Page/03 People.png)

![CTA Section](design-references/04 About Page/04 CTA Section.png)

![Footer Section](design-references/04 About Page/05 FooterSection.png)

## 3.5 Journal Page

![Journal Main](design-references/05 Journal Page/00 Journal Main.png)

![Journey Section](design-references/05 Journal Page/01 Journey.png)

![CTA Section](design-references/05 Journal Page/02 CTA Section.png)

![Footer Section](design-references/05 Journal Page/03 FooterSection.png)

## 3.6 Career Page

![Career Main](design-references/06 Carrer Page/00 Carrer Main.png)

![Open Roles](design-references/06 Carrer Page/01 OpenRoles.png)

![Treat Section](design-references/06 Carrer Page/02 Treat.png)

![CTA Section](design-references/06 Carrer Page/03 CTA Section.png)

![Footer Section](design-references/06 Carrer Page/04 FooterSection.png)

## 3.7 Start A Project Page

![Start Main](design-references/07 Start_a_Project/00 Start Main.png)

![Detail Page](design-references/07 Start_a_Project/01 Detail Page.png)

![Footer Section](design-references/07 Start_a_Project/02 FooterSection.png)

Frontend:
Next.js + Tailwind + TS

Backend:
Next.js API Routes

Database:
MongoDB Atlas + Mongoose

Emails:
Resend

Deployment:
Vercel

Analytics:
PostHog
