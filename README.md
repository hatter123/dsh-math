# dsh-math

A [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) plugin that registers a `math` tool backed by [mathjs](https://mathjs.org/).

## What it does

- `eval` — compute a numeric value
- `simplify` — algebraically reduce an expression (expand/factor/combine like terms)
- `derivative` — symbolic differentiation with respect to a variable

## Install

```sh
dsh plugin --profile web add dsh-math
```

## Prerequisites

None — pure JavaScript, `mathjs` is fetched as a dependency.

## Usage

The agent calls the `math` tool automatically. Examples:

- `2 + 3*4` → `14`
- `simplify((x+1)(x-1))` → `x^2 - 1`
- `derivative(x^2, x)` → `2x`

## License

MIT
