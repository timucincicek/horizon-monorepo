# Placeholders

[Return](../README.md#additional-pages)

Placeholders, indicated by the naming convention `%placeholder-name`, are templates that can be used in your SASS builds using `@extend`.

## Example usage

```scss
.form__input--empty {
    @extend %empty-input-body;
}
```

## Practical example

The first %placeholder added was to make it easier to re-use styling for the growingly complex animated inputs (Empty inputs, big centered labels, otherwise default..)

Let's say, our SCSS looks something like this:

```scss
$-list: ("text", "number", "password");

@for $-type in $-list {
    input[type=#{$-type}] {
        opacity: 0;
        transition: 0s;
    }
}
```

Without use of placeholders, the resulting CSS of this file would be something like:

```css
input[type="text"] {
    opacity: 0;
    transition: 0s;
}

input[type="number"] {
    opacity: 0;
    transition: 0s;
}

input[type="password"] {
    opacity: 0;
    transition: 0s;
}
```

---

But by including a %placeholder template with these shared properties...

```scss
$-list: ("text", "number", "password");
%empty-input-body {
    opacity: 0;
    transition: 0s;
}

@for $-type in $-list {
    input[type=#{$-type}] {
        @extend %empty-input-body;
    }
}

// OR, even simpler:
// ..
input[type="text"] {
    @extend %empty-input-body;
}

input[type="number"] {
    @extend %empty-input-body;
}

input[type="password"] {
    @extend %empty-input-body;
}
```

Creates:

```css
input[type="text"],
input[type="number"],
input[type="password"] {
    opacity: 0;
    transition: 0s;
}
```

Which normally is easily done by writing the SASS grouped, Animated Labels have `@each` loops to write code for WHITELISTED inputs instead of just `<input>` globally.