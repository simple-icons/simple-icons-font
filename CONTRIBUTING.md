# Contributing to Simple Icons Font

Simple Icons welcomes contributions and corrections. Before contributing, please make sure you have read the guidelines below. If you decide to contribute anything, please do the following:

1. Fork this repository
1. Create [a new branch][github flow] from the latest `develop`
1. Start hacking on the new branch
1. Commit and push to the new branch
1. Make a pull request

If you want to request an icon, please [open an issue here][new icon request].

## Local Development

### Building Font Locally

* Make sure you have [NodeJS] installed. Use the version in [`.node-version`](.node-version).
* Install the dependencies using `$ npm install`.
* Build the font using `$ npm run build`.
* The font files can be found in the `font/` directory.

### Testing Font Locally

* Make sure you have [NodeJS] installed. Use the version in [`.node-version`](.node-version).
* Install the dependencies using `$ npm install`.
* Run `npm run test:font` to check glyph sizing and alignment.
* Run `npm test` to build the fonts and serve the test page at `http://localhost:3000/`.
* Select **Code** and enable **Show half-em grid**. Hover over an icon to see its advance width. To preview a custom limit, run `SI_FONT_CODE_MAX_CELLS=7 npm test` and search for AMG.

---

# Versioning

This package is being versioned analog to the `simple-icons` package, the details of which can be found in [the contributing guidelines][simple-icons versioning].

Additionally, patches may be used for non-breaking improvements to the font and major releases may be used to introduce breakings changes beyond removed icons.

[github flow]: https://guides.github.com/introduction/flow/
[new icon request]: https://github.com/simple-icons/simple-icons/issues/new?labels=new+icon&template=icon_request.yml&title=Request%3A+
[NodeJS]: https://nodejs.org/en/download/
[simple-icons versioning]: https://github.com/simple-icons/simple-icons/blob/develop/CONTRIBUTING.md#versioning
