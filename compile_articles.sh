#!/bin/sh
(
    cd mdc
    tsc
)
node mdc/src/index.js './articles' './src/lib/articles' './src/lib/article-index'
