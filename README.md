# Blue by Cybernecs

Blue is a programming language fork of [Blood](https://github.com/anomalyco/blood).
This developer preview keeps the upstream compiler, standard library and tests in
their original format. The Blue launcher stages .blue sources as a temporary
package for the upstream compiler. Native .blue discovery is still pending.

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

## Documentation

[Premiers pas](blue-docs/start.md) · [Build the documentation](blue-docs/README.md) · [Language reference](docs/guide/README.md)

## Origins

[Upstream overview](UPSTREAM.md) · [MIT license](LICENSE) · [Third-party notices](THIRD-PARTY-NOTICES.md)
