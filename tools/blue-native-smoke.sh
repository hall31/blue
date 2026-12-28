#!/bin/sh
# Exercise native source discovery in a standalone checkout, bypassing the launcher.
set -eu
compiler=${1:?Pass the absolute path to the freshly built Blue compiler}
case "$compiler" in
    /*) ;;
    *) echo "Use an absolute compiler path" >&2; exit 2 ;;
esac
sample=$(mktemp -d)
trap 'rm -rf "$sample"' EXIT
cp "$(dirname "$0")/../examples/hello.blue" "$sample/hello.blue"
cd "$sample"
printf '%s\n' 'Package { name: "hello", entry: "hello.main" }' > package.blood
"$compiler" check
"$compiler" test --engine vm
"$compiler" build --dev -o "$sample/hello"
output=$("$sample/hello")
printf '%s\n' "$output"
test "$output" = 'Hello, Blue by Cybernecs!'
cp hello.blue hello.blood
if "$compiler" check >diagnostic.txt 2>&1; then
    echo "Expected a duplicate source error" >&2
    exit 1
fi
grep -F 'duplicate source file' diagnostic.txt
