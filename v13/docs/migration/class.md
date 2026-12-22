## Class diagram

- **A `style` or `classDef` statement may start with a dashed CSS property** (D961): `style C1 font-family:Arial` and `style C1 background-color:#fff,font-size:14px` set the styles of the class. v12 rejected a statement whose first style was dashed, because its `styleComponent` rule had no `MINUS` token; `-`, `.`, `+` and punctuation such as `!` are now read as part of a style. A value in parentheses such as `fill:rgb(255 0 0)` or `width:calc(100% - 20px)` was already kept whole by v12 and still is.
