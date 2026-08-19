import {create, all} from 'mathjs';
import { defineTool } from '@deepseek-ai/dsh-tools'

const math = create(all);

export const name = 'math-tool'
export const inject = ['tools']

export function apply(ctx){
    ctx.tools.register(defineTool({
        name: 'math',
        description: 'Evaluate, simplify, or differentiate a mathematical expression. Use this for exact math: `eval` computes a numeric value, `simplify` algebraically reduces an expression to an equivalent form (expand/factor/combine like terms), and `derivative` symbolically differentiates with respect to a variable.',
        parameters: {
            expression: {
                type: 'string',
                required: true,
                description: 'The math expression, e.g. "2+3*4" or "(x+1)(x-1)" or "x^3",maybe more complex expressions like "integrate(sin(x), x)" or "derivative(x^2, x)".'
            },
            operation: {
                type: 'string',
                required: true,
                enum: ['eval', 'simplify', 'derivative'],
                description: 'eval = compute a numeric value; simplify = reduce to an equivalent expression; derivative = symbolic differentiation.',

            },
            variable: {
                type: 'string',
                description: 'The variable for derivative (defaults to "x" if not specified).',
            },
        },
        output: {
            schema: { type: 'string' },
            render: (_args, value) => [{ type: 'text', text: value }],
        },
        async execute(args) {
                 // 根据模型指定的 operation，走不同的数学操作
            switch (args.operation) {
                case 'eval':
                    // 数值计算：String() 把数字/分数/复数统一变成文字
                    return String(math.evaluate(args.expression))
                case 'simplify':
                    // 符号化简：返回的是 MathNode 对象，.toString() 变成文字
                    return math.simplify(args.expression).toString()
                case 'derivative':
                    // 符号求导：对 variable（默认 x）求导
                    return math.derivative(args.expression, args.variable || 'x').toString()
                default:
                    throw new Error('unknown operation: ' + args.operation)
            }
        },
    }));
}