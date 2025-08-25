# Mixins

[Return](../README.md#additional-pages)

> Mixins allow you to define styles that can be re-used throughout your stylesheet. They make it easy to avoid using non-semantic classes like .float-left, and to distribute collections of styles in libraries.

From the official [SASS documentation](https://sass-lang.com/documentation/at-rules/mixin/)

Table of contents:
- [Overview](#mixin-overview)
- [Usage](#usage)
    - [as templates](#as-templates)
    - [as selectors](#as-selectors)
    - [for automation](#for-automation)
    - [tokens](#tokens)

## Mixin overview

Moved to a separate file: [Mixins in Foundation](./README.OVERVIEW.md)

## Usage

Mixins are re-usable code snippets for SCSS. Their main use is to write `DRY` (Don't Repeat Yourself) SCSS, and there are a few common ways Mixins are employed for this purpose:

- Templates: Recurring styling rules
- Selectors: (S)CSS selectors that you can Nest your css inside
- Automation: Generating classes using For/Each loops
- Fetching Designtoken styling rules & using directly

Mixins can be called directly, or with parameters - behaving like generic Code Functions - though SASS has it's own type of [@functions](../functions/README.md).

## As templates

Example: "base" styling used for Tags, used in both the Tags and Badges component. This Mixin also uses the `font-size-token` mixin to grab the designToken bound font size appointed to token "xs"

```scss
@use '../tokenized-text' as txt;

@mixin tag-base {
    @include txt.font-size-token(xs);
    font-weight: $font-weight-bold;
    border-radius: $border-radius-md;
    box-shadow: none;
    border: 0;
    height: auto;
    min-width: 150px;
    padding: 0 10px;
}
```

Later, in `components/tags`:

```scss
.tag {
    @include tag-base;
}

// results into...
.tag {
    font-size: 14px;
    font-weight: 700;
    border-radius: 4px;
    ...
```

## As selectors

A very easy example of a selector is the mixin for applying styling to the Lely Icons:

```scss
@mixin selector-lely-icon {
    i[class^="lely-icon-"],
    i[class*=" lely-icon-"] {
        @content;
    }
}

.button {
    color: purple;

    // Make the icon inside button purple as well
    @include selector-lely-icon {
        color: purple;
    }
}
```

Another very common usage of Mixins is for more abstract styling Selectors: The most famous one being Media Queries for responsive behaviour.

`_breakpoints.scss` contains a "Screens size X and up:" mixin for example:

```scss
@mixin media-breakpoint-up($_key, $_breakpoints: layout.$grid-breakpoints) {
    $_px: get-breakpoint-min($_key, $_breakpoints);

    @media (min-width: $_px) {
        @content;
    }
}
```

Which could be used like this:

```scss
// Button full width mobile, otherwise "normal" width
.button {
    width: 100%;

    @include media-breakpoint-up(md) {
        width: fit-content;
    }
}
```

The media breakpoint accepts "md" as a parameter and uses a @function to find the right Grid Breakpoint variable.

## For automation

For our `flex` layout, a 0-12 column based grid, the "column" classes to scale content with responsively look like this on the CSS _output_:

```css
.flex__col-0 {
    flex: 0;
}
.flex__col-1 {
    flex: 1;
}
// ...
.flex__col-12 {
    flex: 12;
}

// Plus mobile/breakpoint variants for each breakpoint.
```

Instead of manually writing 60 Flex classes, the following Mixin was created:

```scss
$flex-columns: 12;

@mixin flex-column-classes {
    &-auto {
        flex: auto;
    }

    @for $-i from 0 through $flex-columns {
        &-#{$-i} {
            flex: $-i;
        }
    }
}

// Used as:
.flex__col {
    @include flex-column-classes;
}
```



## Tokens

Most variables/rules from the Design Tokens can be called as single variables, such as the Box Shadows and Colors. However some cases such as `typography` has multi-line styling rules: Font-size & Line-height with a token/key name.

These rules can be [seen here](https://ds.lely.com/8bdf6a7da/p/840896-typography/t/page-840896-79598393-48dcc9-4)

In our SCSS use cases, this Mixin can be called as such:

```scss
    p {
        @include text-size(base);
    }

    h1 {
        @include text-size(10xl);
    }
    ...
```