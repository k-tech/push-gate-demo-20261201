#!/bin/sh
set -eu
out=${1:?请指定空的候选目录}
[ -d "$out" ] && [ ! -e "$out/index.html" ] && [ ! -e "$out/version.json" ]
cp site/index.html "$out/index.html"
cp site/version.json "$out/version.json"
