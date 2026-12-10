# Frontend Mentor — Single-page design portfolio solution

This is my solution to the [Single-page design portfolio challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/singlepage-design-portfolio-2MMhyhfKVo).

## Overview

### The challenge

Users should be able to:

- View the optimal layout depending on their device's screen size
- See hover states for all interactive elements
- Navigate the slider using their mouse, trackpad or touch

### Links

- Live site: https://fm-single-page-design-portfolio.netlify.app
- Repository: https://github.com/Julien-dev-code/fm-single-page-design-portfolio

### Screenshot

![Screenshot of the solution](./screenshot.png)

## Built with

- Semantic HTML5
- CSS custom properties (typography and spacing scale)
- CSS Grid with named template areas
- Flexbox
- Mobile-first workflow
- BEM naming convention
- Vanilla JavaScript
- Native CSS scroll-snap

## What I learned

### Named grid areas keep the breakpoint simple

The services section is a six-card grid that changes shape between mobile
and tablet. Using `grid-template-areas`, the only thing that changes at the
breakpoint is two properties on the parent — the six cards keep the exact
same rules at every screen size.

```css
.services__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-areas:
    "graphic       graphic"
    "ui-ux         apps"
    "illustrations illustrations"
    "photography   photography"
    "motion        motion";
}

@media (min-width: 48rem) {
  .services__grid {
    grid-template-columns: repeat(4, 1fr);
    grid-template-areas:
      "graphic     graphic     ui-ux         apps"
      "graphic     graphic     illustrations illustrations"
      "photography photography motion        motion";
  }
}
```

I also kept placement classes separate from appearance classes, so a card
carries its colour and pattern but never its position in the grid.

### The carousel step has to be measured, not hardcoded

The carousel uses native `scroll-snap` rather than `transform`, so the
browser handles the movement, touch gestures and keyboard scrolling. The
buttons only need to scroll by one slide.

My first version hardcoded that distance, which was wrong at every
breakpoint except the one I happened to be testing. Measuring on each
click keeps it correct even when the viewport changes without a reload.

```js
function getScrollStep() {
  const slide = track.querySelector(".carousel__slide");
  const gap = parseFloat(getComputedStyle(track).columnGap);
  return slide.getBoundingClientRect().width + gap;
}
```

### `getComputedStyle` returns strings

`getComputedStyle(track).columnGap` gives `"27.2px"`, not a number. Adding
it directly to the slide width concatenates instead of adding, with no
error thrown — hence the `parseFloat`. A silent failure worth remembering.

## Continued development

- Keyboard navigation and disabled states on the carousel controls
- Respecting `prefers-reduced-motion` for the smooth scrolling
- Rebuilding the same project with Tailwind CSS to compare both approaches

## Author

- Frontend Mentor — [@Julien-dev-code](https://www.frontendmentor.io/profile/Julien-dev-code)
- GitHub — [@Julien-dev-code](https://github.com/Julien-dev-code)
