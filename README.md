# TL;DR

A little library of web components and utilities.

## Web Components

### lw-arrival-pie

A pie chart or clock view that presents the duration of events over a one hour period.

[src/@littleware/little-elements/lib/arrivalPie/README.md](./src/@littleware/little-elements/lib/arrivalPie/README.md)

### littleware style guide

CSS rules, icons, fonts, and colors underlying littleware web components.

[src/@littleware/little-elements/lib/styleGuide/README.md](./src/@littleware/little-elements/lib/styleGuide/README.md)

### little test utils

Utilities for testing little web components with jasmine and karmajs.

[src/@littleware/little-elements/lib/test/README.md](./src/@littleware/little-elements/lib/test/README.md)

## nodejs services

`little-elements` includes a set of helpers for building, developing, and testing server and web applications with nodejs, custom elements, and typescript.

* `gulpHelper` - a set of [gulp](https://github.com/gulpjs/gulp) rules that can be imported into similarly structured projects
* `testHelper` - helps integrate manual and automated tests
* `little-server` - web-server for static content

[./src/@littleware/little-elements/bin/README.md](./src/@littleware/little-elements/bin/README.md)


## TOC

This [bLog](https://fortelabs.com/blog/para/) explains the PARA method for
organizing information: project, area, resource, and archive.
Our `Archives/` folder has `Completed/` and `Abandoned/` sub-folders, and the
`Projects/` folder has `Planning/` and `Active/` sub-folders.

See [this site](https://documentation.divio.com/introduction/) for an introduction to the different types of documentation (explanation, how-to, tutorial, reference).

### [Areas](./Notes/Areas)

#### [tutorials](./Notes/Areas/tutorial)

#### [explanation](./Notes/Areas/explanation)

* the [little server](./Notes/Areas/explanation/littleServerAndLambda.md) provides a simple [expressjs](https://expressjs.com) server for locally serving web apps to clients and running server side express routers
* [executable test plans](./Notes/Areas/explanation/executableTestPlans.md) provide a framework for specifying, running, reporting from, and automating test plans that begin as instructions to for manual testing
* [async toolbox](./Notes/Areas/explanation/asyncToolbox.md) pattern for javascript

#### [how-tos](./Notes/Areas/howto)

* [dev-test](Notes/Areas/howto/devTest.md)

### Tutorials

### Reference

* [release notes](Notes/Areas/reference/releaseNotes.md)

