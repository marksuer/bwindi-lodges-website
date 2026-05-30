#!/bin/bash
export PATH="/Users/marksuer/.local/node/bin:$PATH"
exec node node_modules/.bin/next dev -p "$1"
