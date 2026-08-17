# dsh-math

[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 的科学计算插件。它注册一个 `math` 工具，同时覆盖数值计算与符号代数（CAS），让 agent 无需离开对话即可求值表达式、推导与化简公式。

## 功能

`math` 工具接收 `operation`（操作）、`expression`（表达式）和可选的 `variable`（变量）。

| operation | 说明 | 引擎 |
|---|---|---|
| `eval` | 数值表达式：单位换算、矩阵、统计、复数、大数 | mathjs |
| `simplify` | 化简表达式 | Algebrite |
| `expand` | 展开表达式 | Algebrite |
| `factor` | 因式分解多项式 | Algebrite |
| `derivative` | 对变量求导 | Algebrite |
| `integral` | 符号不定积分 | Algebrite |
| `solve` | 求多项式的根 | Algebrite |

两个引擎分工：**mathjs** 负责数值求值（单位、矩阵、统计、复数、大数），**Algebrite** 负责符号代数（积分、因式分解、解方程——这些是 mathjs 不提供的）。

## 安装

从 npm：

```sh
dsh plugin --profile web add dsh-math
```

从 Git 仓库（需要仓库提供 `prepare` 脚本以构建，或固定到某个 commit）：

```sh
dsh plugin --profile web add github:owner/dsh-math
```

## 用法

agent 在需要计算时会自动调用 `math` 工具。它能回答的示例：

- 行列式：`det([[1,2],[3,4]])` → `-2`
- 单位换算：`5 cm to inch` → `1.9685039370078743 inch`
- 大数：`2^100` → `1.2676506002282294e+30`
- 求导：`derivative(x^2, x)` → `2*x`
- 积分：`integral(x^2, x)` → `1/3*x^3`
- 解方程：`roots(x^2 - 3x + 2)` → `[1,2]`

## 许可证

MIT
