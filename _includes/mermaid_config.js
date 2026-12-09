{
  // Overrides the theme's empty mermaid_config.js. Diagrams keep Mermaid's
  // default (light) theme, with these changes for the dark page (WCAG 2.2
  // AA, December 2026), measured against the page background, #27262b:
  //  - flowchart lines and arrowheads: the Teams purple #b4a0ff, 6.7:1
  //    (the theme's #333333 was 1.2:1, WCAG 1.4.11);
  //  - mind map sections: the third (cScale3, #c386ff) had white labels,
  //    2.6:1; #1a1a1a makes them 6.8:1 (WCAG 1.4.3). The other sections
  //    already have dark labels.
  // The exam weights pie chart on the home page sets its own colours in
  // index.md.
  themeVariables: {
    lineColor: "#b4a0ff",
    arrowheadColor: "#b4a0ff",
    cScaleLabel3: "#1a1a1a"
  }
}
