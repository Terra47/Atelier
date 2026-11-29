# Angular

## Structure
- Standalone components with a template and a component stylesheet (`styleUrl`). Build primitives in a shared folder, compose feature screens from them. Use the project's `.scss` or `.css` convention.
- Tokens are CSS custom properties in `src/styles.scss`, read from component styles. Component styles are encapsulated by default. Pass design through variables, not `::ng-deep`.
- Use the new control flow (`@if`, `@for`) and signals where the project's version has them, and follow the version already in use.

## Angular Material
- Theme it through the Material theming API (v18 and later: the `mat.theme` mixin with `color`, `typography` and `density`; older versions: `mat.define-light-theme`). Set the direction's palette, typography and density there, and use `--mat-sys-*` and component tokens for fine control.
- Do not leave the default Material purple or blue, the default elevation shadows and the default Roboto if the direction chose otherwise.

## States and accessibility
- Use the CDK for focus trap, overlay and a11y primitives. Reactive forms with `mat-error` or custom error text tied to the field. Use `NgOptimizedImage` with dimensions and `alt`.
- Loading and empty states with `@if` on request state, and an error state with a retry action.

## Slop to watch for
- `::ng-deep` overrides everywhere, `!important`, a Material theme left at defaults, `(click)` on a `div`.
