# Core Components using React

This project is intended to provide a comprehensive glossary of React components to be used in projects.
It also includes a theming strategy and basic components.

Some of the components are built from scratch whereas others are based in other libraries.
In both cases all the components should provide an easy to customize interface. PR's to improve them are always more than welcome.

## How to test this library locally

For local development of this library, run `pnpm install` to install all the dependencies required.

Then you can run storybook with `pnpm storybook` and see all of the components more in depth and how to interface/customize them.

## How to try local changes in another project

If the other project already has `@gdcorte/react-core-components` installed, run this from the root of this repository:

```bash
make link SITE=../my-project
```

This rebuilds the library whenever a file changes and copies each successful build into that project's `node_modules`. Keep it running while you work and press `Ctrl+C` to stop.

If you add or change dependencies in this library, install them in the other project too. To go back to the published version, reinstall the package there.
