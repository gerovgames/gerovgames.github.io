#!/bin/sh
set -eu
mkdir -p dist
cp index.html 404.html styles.css games.js site-privacy.js logo.svg 2dplayer.gif lilita.ttf Lilita-OFL.txt _redirects _headers dist/
cp -R ocean-outlaws games dist/
