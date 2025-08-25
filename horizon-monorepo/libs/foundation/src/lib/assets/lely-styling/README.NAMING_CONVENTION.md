# Naming convention

[Return](./README.md)

The Foundation SCSS is built using a strict naming convention.

Table of contents:

- [Classnames](#classnames)
- [Variables/abstracts](#variablesabstracts)
- [Files](#files)

## Classnames

The CSS classnames in Foundation follow the [BEM (Block Element Modifier)](https://getbem.com/) methodology, meaning:

- classnames are in lower kebab-case by default
- double underscores are added to names to make them "parts" of the main "block"
- double dashes are added between block and name for "variants" of the main block

Examples:

- `.form__control`
- `.button--primary`
- `.white-space--nowrap`
- `<button className="button button--secondary">...</button>`

Additionally, we prefer to not nest blocks _within_ blocks, to avoid classnames such as `block__element__element--modifier`

## Variables/abstracts

All variables, mixins, functions and other abstracts are always in **lower kebab-case**.

Global (shared) abstracts examples:
- `$color-neutral-80`
- `var(--theme-text-default)`
- `@include media-breakpoint-up(md)`

*Private* variables/abstracts, which only exist in one file outside of `/abstracts/`, must always start with a minus (-) symbol in the name.

For example:
- `$-checkbox-base: 24px;`
- `%-button-base`
- `@mixin -template-label-defaults`

## Files

Folder- and filenames are always in **lower kebab-case**.

Sub-files - standalone files that are included in the `index` files, always start with an underscore (_) symbol in the name. 

Examples:
- `index.scss`
- `lely-stylesheet.scss`
- `_buttons.scss`
- `_inputs-animated.scss`

