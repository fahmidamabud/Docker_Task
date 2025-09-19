export interface ExpressionContext {
    [key: string]: unknown;
}
export declare class ExpressionEvaluatorService {
    private readonly logger;
    private readonly handlebars;
    constructor();
    evaluate(expression: string, context: ExpressionContext): unknown;
    evaluateObject(obj: unknown, context: ExpressionContext): unknown;
    createContext(nodeData: Record<string, unknown>): ExpressionContext;
    validateExpressions(parameters: unknown, context: ExpressionContext): boolean;
    getAvailableHelpers(): string[];
    private hasExpression;
    private isSingleExpression;
    private evaluateSimpleFunction;
    private resolvePropertyPath;
    private setupHandlebarsHelpers;
}
