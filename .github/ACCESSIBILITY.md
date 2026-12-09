# Accessibility

I want everyone preparing for MS-700 to be able to read and get around these notes, including people who use a keyboard instead of a mouse, a screen reader, screen magnification, high zoom or any other assistive technology. This statement covers what the site does today, how it was last checked, where it still falls short, and how to tell me about a barrier.

> [!NOTE]
> **Target: [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/).** This is the goal that guides the work, not a claim of conformance. The site has been checked against it by me, as described under [Latest Check](#-latest-check), not audited by a third party.

---

## ✅ What's in Place

- **Keyboard:** every link and control works from the keyboard. A **Skip to main content** link comes first on every page, and **Previous** / **Next** and **Back to top** buttons close every page. Buttons show a solid focus outline. Wide tables, code blocks and diagrams that scroll sideways can take keyboard focus, so you can scroll them with the arrow keys, and a screen reader announces each one by name, such as "Diagram: Domain Overview".
- **Search:** results are ordinary links you can reach with **Tab**, and a screen reader announces how many results there are as you type.
- **Screen readers:** each page declares its language and uses landmarks for the header, navigation, search, main content and footer, with a single footer landmark. The previous and next page buttons are a labelled navigation region. Code blocks are read as code, without their line numbers, and the checkboxes in the cheatsheet checklists are named after their item.
- **Diagrams:** each diagram is named after its section, such as "Diagram: Domain Overview". If JavaScript is off, you see the diagram's text definition instead of an empty box.
- **Colour and contrast:** page text, links, the footer credit line, code highlighting, the search placeholder, search results and every label inside the diagrams meet the WCAG AA contrast ratio of 4.5:1, and diagram lines and arrows reach at least 3:1. Links use the Teams purple `#b4a0ff` (6.7:1 on the page) in place of the theme's blue (4.1:1). Links in running text are underlined in their own colour, so they never rely on colour alone.
- **Zoom and small screens:** the layout reflows down to 320 pixels wide (the equivalent of 400% zoom) without the page scrolling sideways. On narrow screens the navigation moves into a menu. Diagrams stop shrinking once their labels reach 12 pixels, and scroll inside their own box from there.
- **One theme:** the site has a single dark theme, so there's no setting to get wrong and no preference is stored in your browser.

## 🔍 Latest Check

**December 9, 2026.** These fixes were ported from the [DP-700 Study Notes](https://github.com/marcogrimaldi29/dp-700-study-notes/blob/main/.github/ACCESSIBILITY.md), which had a full check the same day, and recoloured to this site's Teams purple.

I checked the home page, **02 — Teams, Channels, Chats & Apps** and **05 — Quick Reference Cheatsheet** with [axe-core](https://github.com/dequelabs/axe-core) 4.14.1 against the WCAG 2.0, 2.1 and 2.2 Level A and AA rules and axe's best-practice rules, at desktop width (1,280 pixels) and at 320 pixels. Before the fixes it found:

- **Contrast (1.4.3):** the footer credit line (2.2:1), code comments in the cheatsheet (2.2:1), and the theme's link blue on the sidebar credit (4.1:1)
- **Keyboard (2.1.1):** tables and code blocks that scroll sideways couldn't take focus
- **Name, role and value (4.1.2):** the 16 checkboxes in the cheatsheet checklists had no name
- **Landmarks:** the theme credit in the sidebar was a second footer landmark

The same changes also bring over the DP-700 fixes for problems axe doesn't report on these pages: underlined links (1.4.1), button focus outlines (2.4.7), the sidebar credit's place in the Tab order on narrow screens (2.4.3), diagram names (1.1.1) and a minimum diagram text size (1.4.4), the table styling that made some browsers drop table semantics, line numbers read aloud before the code, and search results that weren't announced.

axe can't check text and lines inside diagrams, so I measured those by hand on all seven pages: every label against the shape or page behind it, and every line against the page. The labels on the exam weights pie chart were light grey on purple slices (2.0 to 3.9:1), the flowchart lines and arrows were dark grey on the dark page (1.2:1), and one branch of the mind maps on pages 00 to 02 had white labels on light purple (2.6:1).

I applied the fixes to the live pages in the browser before publishing them and ran the same check again: axe found no violations at either width, best-practice rules included, and no page scrolled sideways at 320 pixels. I measured the new colours by hand: the credit line is 5.8:1, code comments 4.9:1, the search placeholder 5.2:1 and links 6.7:1 on the page and 7.7:1 in the sidebar. With the diagrams redrawn in their new colours, every diagram label on all seven pages reaches at least 6.3:1 and every line at least 5.9:1.

Automated tools catch only part of what matters, so treat this as a self-assessment, not a guarantee.

## 💻 Supported Environments

The site is built for current versions of Microsoft Edge, Google Chrome, Mozilla Firefox and Apple Safari, on desktop and mobile. If something doesn't work with NVDA, JAWS, Narrator, VoiceOver, TalkBack or another assistive technology, treat it as a bug and report it.

## ⚠️ Known Limitations

- **Only three of the seven pages had a full axe run.** The other four use the same layout and fixes, and their diagrams were measured, but they haven't had their own run.
- **Not yet tested by a screen-reader user.** The checks above are automated or done by keyboard. Nobody has yet worked through the notes with NVDA, JAWS or VoiceOver.
- **No automated check runs when the site is built,** so a later change could introduce a problem that stays until the next manual check.
- **Diagrams are drawn as images.** A screen reader announces each diagram by the name of its section, but it may not be able to follow the diagram box by box, and the diagrams have no separate text description.
- **The exam weights pie chart on the home page matches slices to its legend by colour.** The table under it gives the same weights as text.
- **Wide tables, code blocks and diagrams scroll sideways** rather than shrinking the text. You can scroll them with the keyboard, but it can still be awkward with a screen magnifier.
- **The arrow keys in search aren't announced.** They highlight a result on screen, but focus stays in the search box, so a screen reader doesn't read the highlighted result. Press **Tab** to move through the results as links instead.
- **The theme credit is hidden on narrow screens,** to keep the Tab order in step with the page. Just the Docs is still credited in the footer of every page.
- **English only.** The notes follow the English version of the exam and Microsoft's English documentation.

## 🐞 Reporting a Barrier

If something gets in your way, please [open an issue](https://github.com/marcogrimaldi29/ms-700-study-notes/issues/new?template=ISSUE_TEMPLATE.md), choose **🐞 Bug** (or **📱 Device issue** if it only happens on one device), and start the title with **"Accessibility:"**.

It helps to include:

- What you were trying to do, and what got in the way
- A link to the page or section
- Your device, operating system and browser
- Any assistive technology you use, with its version if you know it
- A screenshot or recording, only if you're comfortable sharing one

You never need to share anything about your own functional diversity, only what went wrong. If you can't use GitHub, send me a private message on [LinkedIn](https://www.linkedin.com/in/marco-grimaldi29/) instead, starting it with **"Accessibility: MS-700 Study Notes"**.

## 🔄 What Happens Next

Barriers that stop you reading or moving around the notes come first, ahead of other site bugs and content reports. I maintain the site on my own, so fixes are best effort, as the [contributing guide](https://github.com/marcogrimaldi29/ms-700-study-notes/blob/main/.github/CONTRIBUTING.md) explains. If a fix will take a while, I'll suggest a workaround on the issue where there is one.

---

*Last reviewed: December 9, 2026.*
