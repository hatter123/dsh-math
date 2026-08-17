import { create, all } from 'mathjs'
import Algebrite from 'algebrite'
import { defineTool } from '@deepseek-ai/dsh-tools'

// 插件的名字（工号），以及它依赖的服务
export const name = 'math-tool'
export const inject = ['tools']

// mathjs 全功能实例：数值、单位、矩阵、统计、复数、大数
const math = create(all)

// operation 的合法取值（枚举）
const OPERATIONS = ['eval', 'simplify', 'expand', 'factor', 'derivative', 'integral', 'solve']

// 把 operation 拼成 Algebrite 能懂的符号命令
function symbolicCall(operation, expression, variable) {
  switch (operation) {
    case 'simplify': return `simplify(${expression})`
    case 'expand': return `expand(${expression})`
    case 'factor': return `factor(${expression})`
    case 'derivative': return `derivative(${expression}, ${variable})`
    case 'integral': return `integral(${expression}, ${variable})`
    case 'solve': return `roots(${expression})`
    default: return expression
  }
}

export function apply(ctx) {
  ctx.tools.register(defineTool({
    name: 'math',
    description: '科学计算工具：对数学表达式做数值求值（支持单位换算、矩阵、统计、复数、大数），或做符号代数运算（化简、展开、因式分解、求导、积分、解方程）。',
    parameters: {
      operation: {
        type: 'string',
        enum: OPERATIONS,
        required: true,
        description: '要执行的操作。eval = 数值求值（支持单位、矩阵、统计）；其余为符号代数运算。',
      },
      expression: {
        type: 'string',
        required: true,
        description: '要计算的数学表达式，例如 "2^100"、"5 cm to inch"、"det([[1,2],[3,4]])"、"x^2 + 2x + 1"。',
      },
      variable: {
        type: 'string',
        description: '用于导数/积分/解方程的变量。默认为 "x"。',
      },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => [{ type: 'text', text: value }],
    },
    async execute(args) {
      const variable = args.variable ?? 'x'
      try {
        if (args.operation === 'eval') {
          // 数值类 → mathjs（能算单位/矩阵/统计）
          return math.format(math.evaluate(args.expression))
        }
        // 符号类 → Algebrite（能积分/解方程/因式分解）
        return Algebrite.run(symbolicCall(args.operation, args.expression, variable))
      } catch (error) {
        return `Error: ${error.message}`
      }
    },
  }))
}