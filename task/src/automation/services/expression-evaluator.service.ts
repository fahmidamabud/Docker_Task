import { Injectable, Logger } from '@nestjs/common';
import { randomUUID } from 'crypto';
import * as Handlebars from 'handlebars';

export interface ExpressionContext {
  [key: string]: unknown;
}

interface HandlebarsOptions {
  fn: (context: unknown) => string;
  inverse: (context: unknown) => string;
  hash: Record<string, unknown>;
  data: unknown;
}

const PREFIX = 'fn:';

@Injectable()
export class ExpressionEvaluatorService {
  private readonly logger = new Logger(ExpressionEvaluatorService.name);
  private readonly handlebars: typeof Handlebars;

  constructor() {
    this.handlebars = Handlebars.create();
    this.setupHandlebarsHelpers();
  }

  /**
   * Evaluates an expression string against the provided context
   * Supports Handlebars syntax: {{start.data.itemId}}, {{get_note.data.clientId}}
   * Also supports template strings: "Some text {{expr1}} more text {{expr2}}"
   * Custom functions with fn: prefix: {{fn:now}}, {{fn:addDays date 7}}
   * Returns original data types for single expressions (e.g., numbers, booleans, objects)
   */
  evaluate(expression: string, context: ExpressionContext): unknown {
    if (!this.hasExpression(expression)) {
      return expression;
    }

    try {
      // If it's a single expression, try to preserve original data type
      if (this.isSingleExpression(expression)) {
        const match = expression.trim().match(/^{{\s*([^}]+)\s*}}$/);
        if (match) {
          const path = match[1].trim();

          // Handle simple function calls directly to preserve types
          if (path.startsWith(PREFIX) && !path.includes(' ')) {
            return this.evaluateSimpleFunction(path, context);
          }

          // For simple property access, resolve directly
          if (!path.includes(PREFIX)) {
            const originalValue = this.resolvePropertyPath(path, context);
            if (originalValue !== undefined) {
              this.logger.debug(
                `Single expression evaluated ${expression}  with original type  ${typeof originalValue}`,
              );
              return originalValue;
            }
          }
        }
      }

      // For complex expressions or template strings, use handlebars
      const template = this.handlebars.compile(expression, {
        strict: true,
        noEscape: true,
      });

      const result = template(context);

      this.logger.debug(`Expression evaluated successfully ${expression}`);

      return result;
    } catch (error) {
      this.logger.error(`Failed to evaluate expression ${expression}`, error);
      throw new Error(`Expression evaluation failed: ${expression}`);
    }
  }

  /**
   * Evaluates all expressions in an object recursively
   */
  evaluateObject(obj: unknown, context: ExpressionContext): unknown {
    if (typeof obj === 'string') {
      return this.evaluate(obj, context);
    }

    if (Array.isArray(obj)) {
      return obj.map((item) => this.evaluateObject(item, context));
    }

    if (obj && typeof obj === 'object') {
      const result: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(obj)) {
        result[key] = this.evaluateObject(value, context);
      }
      return result;
    }

    return obj;
  }

  /**
   * Creates a context object for workflow execution
   */
  createContext(nodeData: Record<string, unknown>): ExpressionContext {
    return {
      ...nodeData,
    };
  }

  /**
   * Validates that all required expressions can be resolved
   */
  validateExpressions(parameters: unknown, context: ExpressionContext): boolean {
    try {
      this.evaluateObject(parameters, context);
      return true;
    } catch (error) {
      this.logger.warn('Expression validation failed', error);
      return false;
    }
  }

  /**
   * Get list of all registered custom helper functions
   * Returns helpers dynamically from the Handlebars instance
   */
  getAvailableHelpers(): string[] {
    // Get registered helpers from handlebars instance
    const registeredHelpers = Object.keys((this.handlebars as any).helpers || {});
    return registeredHelpers.filter((helper) => helper.startsWith(PREFIX));
  }

  private hasExpression(value: string): boolean {
    return typeof value === 'string' && value.includes('{{') && value.includes('}}');
  }

  private isSingleExpression(value: string): boolean {
    return typeof value === 'string' && /^{{\s*[^}]+\s*}}$/.test(value.trim());
  }

  private evaluateSimpleFunction(functionCall: string, context: ExpressionContext): unknown {
    try {
      switch (functionCall) {
        case `${PREFIX}now`:
          return new Date();
        case `${PREFIX}today`: {
          const date = new Date();
          date.setHours(0, 0, 0, 0);
          return date;
        }
        case `${PREFIX}nextDay`: {
          const next = new Date();
          next.setDate(next.getDate() + 1);
          return next;
        }
        case `${PREFIX}uuid`:
          return randomUUID();
        default: {
          // For unknown functions, fall back to handlebars
          const template = this.handlebars.compile(`{{${functionCall}}}`, {
            strict: true,
            noEscape: true,
          });
          return template(context);
        }
      }
    } catch (error) {
      this.logger.error('Simple function evaluation failed', error);
      throw error;
    }
  }

  private resolvePropertyPath(path: string, context: ExpressionContext): unknown {
    // Validate the path contains only safe characters
    if (!/^[a-zA-Z_][a-zA-Z0-9_.]*$/.test(path)) {
      return undefined;
    }

    const parts = path.split('.');
    let current: unknown = context;

    for (const part of parts) {
      if (current === null || current === undefined) {
        return undefined;
      }

      if (typeof current !== 'object' || !(part in (current as Record<string, unknown>))) {
        return undefined;
      }

      current = (current as Record<string, unknown>)[part];
    }

    return current;
  }

  private setupHandlebarsHelpers(): void {
    // Date helpers
    this.handlebars.registerHelper(`${PREFIX}now`, () => {
      return new Date();
    });

    this.handlebars.registerHelper(`${PREFIX}today`, () => {
      const date = new Date();
      date.setHours(0, 0, 0, 0);
      return date;
    });

    this.handlebars.registerHelper(`${PREFIX}nextDay`, function (...args: unknown[]) {
      const date = args.length > 1 ? (args[0] as Date) : undefined;
      const baseDate = date instanceof Date ? date : new Date();
      const next = new Date(baseDate);
      next.setDate(next.getDate() + 1);
      return next;
    });

    this.handlebars.registerHelper(`${PREFIX}addDays`, function (...args: unknown[]) {
      const date = args[0] as Date;
      const days = args[1] as number;

      if (!(date instanceof Date) || typeof days !== 'number') {
        throw new Error(`${PREFIX}addDays requires a Date and number`);
      }
      const result = new Date(date);
      result.setDate(result.getDate() + days);
      return result;
    });

    // String helpers
    this.handlebars.registerHelper(`${PREFIX}concat`, (...args: unknown[]) => {
      const values = args.slice(0, -1);
      return values.join('');
    });

    this.handlebars.registerHelper(`${PREFIX}upper`, function (...args: unknown[]) {
      const str = args[0] as string;
      if (typeof str !== 'string') {
        throw new Error(`${PREFIX}upper requires a string`);
      }
      return str.toUpperCase();
    });

    // UUID helper
    this.handlebars.registerHelper(`${PREFIX}uuid`, () => {
      return randomUUID();
    });

    // Math helpers
    this.handlebars.registerHelper(`${PREFIX}add`, function (...args: unknown[]) {
      const a = args[0] as number;
      const b = args[1] as number;

      if (typeof a !== 'number' || typeof b !== 'number') {
        throw new Error(`${PREFIX}add requires two numbers`);
      }
      return a + b;
    });

    const registeredHelpers = Object.keys((this.handlebars as any).helpers || {});
    const fnHelpers = registeredHelpers.filter((helper) => helper.startsWith(PREFIX));
    this.logger.log(`Registered ${fnHelpers.length} custom helpers with ${PREFIX} prefix`);
  }
}