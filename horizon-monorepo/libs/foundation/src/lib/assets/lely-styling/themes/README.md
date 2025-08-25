# Themes

[Previous](../README.md)

The Themes folder contains modifications for components that are bound to a "theme". This does not refer to Dark/Light mode, instead including wider changes ranging from contrast colors to spacing/sizing adjustments.

**Table of contents:**
- [About](#about)
- [Dense](#dense)
- [Inverted](#inverted)
    - [The future of inverted](#the-future-of-inverted)

## About

Currently as of writing this, there are two themes:

- Dense (compact components)
- Inverted (Contrast colors, Previously known as "red-on-red")

## Dense

'Dense' versions of components usually have less padding, smaller icons and are more compact in general. These have in the past mostly been used in Lely Horizon.

Dense can be applied to both parts of pages, single (wrapped) elements or full pages.

The mixin `selector-theme-dense` can be used to create styling rules for these components. For example, buttons:

```scss
@use "../../abstracts/" as *;

@include selector-theme-dense {
    button,
    .button {
        padding: 0 token-spacing(xs);
        gap: token-spacing(xs);
    }
}
```

Which results into

```css
.ui--dense button,
.ui--dense .button {
    padding: 0 4px;
    gap: 4px;
}
```


## Inverted

**Revamp/Work in progress**

The 'inverted' theme consists mainly of color changes for components - for using them on colored backgrounds.

An easy example being the usage of a Primary button (red) on top of the Login page (Same red background) - the "inverse" version of the primary button is darkened to be contrast color compliant and visible enough.

### The future of inverted

**Summary of advice:**

- Remaining Component inverse/inverted styling should move to the `theme` directory.
- Inverse themes should be refactored to be implemented on the Code end, using the regular color variables rather than adding a big amount of extra dynamic Token variables.

**Full explanation:**

Currently, inverted styling rules for components exists both in the theme folder (newest, most recent components) and in older recent components directly. At some point in development, the FrontEnd & UX team discovered that token variable names for inverted colors started conflicting (needing a "primary" color both in dark & light, for example) taking us back to the drawing board.

Currently, an example of an inverted component (Chip) looks like this:

```scss
.chip {
    &[inverse],
    &--inverse {
        background: var(--theme-background-secondary-inverted-default);
        color: var(--theme-text-light);
```

Which follows our usage of sticking to modern `var(--theme...)` color codes from @lely/tokens, which natively can be swapped from Light/Dark mode by changing the assignment of the `var(--theme...)` like anywhere else.

However, my personal advice is to instead implement the Inverted components fully at the Developer's end of Foundation, in a slightly more hardcoded way. Regular SCSS variables instead of CSS Var()'s, For example:

```scss
@use "../../../abstracts/" as *;

html, html[data-theme='light'] {
    .chip {
        &[inverse],
        &--inverse {
            background: $color-neutral-20;
            color: $color-white-100;
        }
    }
}

html[data-theme='dark'] {
    .chip {
        &[inverse],
        &--inverse {
            background: $color-white-100;
            color: $color-neutral-20;
        }
    }
}
```