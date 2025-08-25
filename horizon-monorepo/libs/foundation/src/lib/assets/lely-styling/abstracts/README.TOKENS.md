# Design Tokens & Abstracts

[Return](./README.md#additional-pages)

The Abstracts folder is the main way Foundation receives variables (and re-uses in mixins, etc) from the @lely/tokens package.

For example, _shadows.scss in /variables/ contains the following:

```scss
@forward '@lely/tokens/dist/box-shadow';
```

Which results in components such as the filter menu being able to use variables such as `$box-shadow-md` directly.

