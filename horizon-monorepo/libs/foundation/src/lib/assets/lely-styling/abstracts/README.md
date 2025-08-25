# Abstracts

[Return to main](../README.md)

Table of contents:

- [About](#about)
- [Usage](#usage)
- [Additional pages](#additional-pages)

## About

**Abstracts** is the subfolder containing all globally re-usable variables, mixins, functions and more. 

Importantly, there are *no* style definitions in these folders. Building the entire abstracts folder with SASS should always result in an **empty css file.**

## Usage

To use abstracts in your own SCSS files outside of foundation, you can import them using the following:

```scss
@use "@lely/foundation/abstracts" as *;
```

Inside Foundation itself, usage looks like this:

```scss
@use "../abstracts/" as *;
```

The `as *` is an optional parameter when importing abstracts through `@use` - when not included, everything imported from abstracts will be put in a namespace matching the source filename, meaning to use the variables you'd have to write something like...

```scss
@use "@lely/foundation/abstracts";

.text--lely-red {
    color: $color-red-50; // doesn't work without 'as *;'
    color: abstracts.$color-red-50; // works
}
```

## Additional pages:

- [Design tokens & Abstracts](./README.TOKENS.md)
- [Mixins](./mixins/README.md)
- [Variables](./variables/README.md)
- [Functions](./functions/README.md)
- [Placeholders](./placeholders/README.md)