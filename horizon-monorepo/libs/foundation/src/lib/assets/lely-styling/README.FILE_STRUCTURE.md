# File Structure

[Return](./README.md)

This is where all the (.SCSS) Stylesheets for @lely/foundation exist, divided in several sub-folders.

## Concept

All of the .scss files in these folders are combined in the main file: `lely-stylesheet.scss`.

This is organised using a (slightly modified) version of the [7-1 pattern](https://sass-guidelin.es/#the-7-1-pattern) - a pattern that started as a Lord of the Rings joke (7 files to rule them, one file to bind them all...)

In short; our one main file imports all the files below in a **specific** load order to prevent issues with rule priorities (i.e. root level rules being more important than component specific ones) and keeping the large amount of SCSS files maintainable - while re-using as much as possible.

### How?

Each sub-folder contains an `index.scss` file which @forward's _(import & pass on)_ each separate sass file. The main file @forward's these indexes to allow to either build or import all of @lely/foundation in one go.

Usage example:

```scss
@forward "@lely/foundation/";
```

### The one exception

One specific folder - `/abstracts/` - is not included in the main file. Instead, the Abstracts folder is used in most of the files itself via the `@use` import method - in short, @use imports to _only_ this file and does not pass it on, preventing tons of duplicate styling in the output files.

Example:

```scss
@use '../abstracts/' as *;
```

Importantly, the abstracts folder contains **no styling rules**. Only variables, functions, mixins and placeholders.

## Folder structure

```
lely-styling/
|
|- abstracts/
|- |- functions/     # Re-usable functions, such as sorting by value
|- |- mixins/        # Selectors & templates, i.e. media breakpoints
|- |- |- form-elements/
|- |- |- templates/  # Templates for components & states that grew too large otherwise.
|
|- base/            # Contains all "core/base" styling. Root, typography, etc. 
|
|- components/      # Standalone component styling. i.e. Buttons.
|- |- forms/        # Form components
|- |- tags/         # Badges, Tags & other similar elements - grouped.
|
|- layout/          # Styling for layout - i.e. flex, grid, headers
|
|- modifiers/       # Classes that exist to change only one thing; such as "text--bold".
|- |- text/         # Grouped typography options
|
|- pages/           # Page specific styling - this folder should remain as small as possible.
|
|- themes/          # Themed variants of previous styling rules; does not contain dark-mode.        
|- |- dense/        # "Dense" versions of components.
|- |- inverted/     # "Inverted" versions of components
|
|- vendors/         # 3rd party styling adjustments or imports. Keep small.
|

```