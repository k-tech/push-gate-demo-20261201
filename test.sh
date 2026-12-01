#!/bin/sh
set -eu
exec node --test --test-reporter=tap tests/site.test.mjs
