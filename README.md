# Blue by Cybernecs

Blue is a programming language fork of [Blood](https://github.com/anomalyco/blood).
This developer preview keeps the upstream compiler, standard library and tests in
their original format. The Blue launcher stages .blue sources as a temporary
package for the upstream compiler. The fork's compiler source recognizes .blue and .blood modules together.
That change requires rebuilding the compiler. The published upstream binary
still needs the launcher.

## Start here

Use Python 3.9+, Clang 16+, LLD and the [Blood toolchain](UPSTREAM.md#get-started) on PATH.

```sh
./blue check examples/hello.blue
./blue test examples/hello.blue
./blue run examples/hello.blue
./blue build examples/hello.blue -o hello
```

A standalone source needs a simple namespace and a main function.
For a project, pass a directory containing package.blue and .blue sources.
Only source files are staged. Programs run in the temporary package directory.
Run trusted code only. The compiler is pre-alpha and its cryptography and TLS
remain unaudited. See [security limitations](.github/SECURITY.md).

## Native compiler development

Follow the [compiler workflow](docs/compiler-workflow.md) to build the fork.
In a native checkout, use package.blood and workspace.blood manifests. Source
modules can use .blue, including sibling tests such as invoice_tests.blue.
Keep one extension per source stem in each directory. A checkout containing
both invoice.blue and invoice.blood will be rejected during discovery.

To build and exercise native module discovery on Linux with the upstream toolchain
and Clang 16+ on PATH, run these commands from the repository root.

```sh
build_dir=$(mktemp -d)
blood load --stage-only .
blood build --dev blood.drive.main -o "$build_dir/blue-native"
mkdir "$build_dir/std-store"
BLOOD_STD_STORE=0 "$build_dir/blue-native" build --std-store "$build_dir/std-store"
sh tools/blue-native-smoke.sh "$build_dir/blue-native"
```

The smoke test checks, tests, compiles and executes a standalone .blue source,
then verifies duplicate detection when a .blood sibling shares its name.
The fork signs its own standard library. Keep the newly generated std-store
next to the executable or set BLOOD_STD_STORE to its absolute path.

## Documentation

[Premiers pas](blue-docs/start.md) · [Build the documentation](blue-docs/README.md) · [Language reference](docs/guide/README.md)

## Origins

[Upstream overview](UPSTREAM.md) · [MIT license](LICENSE) · [Third-party notices](THIRD-PARTY-NOTICES.md)
