"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ExpressionEvaluatorService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpressionEvaluatorService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const Handlebars = require("handlebars");
const PREFIX = 'fn:';
let ExpressionEvaluatorService = ExpressionEvaluatorService_1 = class ExpressionEvaluatorService {
    constructor() {
        this.logger = new common_1.Logger(ExpressionEvaluatorService_1.name);
        this.handlebars = Handlebars.create();
        this.setupHandlebarsHelpers();
    }
    evaluate(expression, context) {
        if (!this.hasExpression(expression)) {
            return expression;
        }
        try {
            if (this.isSingleExpression(expression)) {
                const match = expression.trim().match(/^{{\s*([^}]+)\s*}}$/);
                if (match) {
                    const path = match[1].trim();
                    if (path.startsWith(PREFIX) && !path.includes(' ')) {
                        return this.evaluateSimpleFunction(path, context);
                    }
                    if (!path.includes(PREFIX)) {
                        const originalValue = this.resolvePropertyPath(path, context);
                        if (originalValue !== undefined) {
                            this.logger.debug(`Single expression evaluated ${expression}  with original type  ${typeof originalValue}`);
                            return originalValue;
                        }
                    }
                }
            }
            const template = this.handlebars.compile(expression, {
                strict: true,
                noEscape: true,
            });
            const result = template(context);
            this.logger.debug(`Expression evaluated successfully ${expression}`);
            return result;
        }
        catch (error) {
            this.logger.error(`Failed to evaluate expression ${expression}`, error);
            throw new Error(`Expression evaluation failed: ${expression}`);
        }
    }
    evaluateObject(obj, context) {
        if (typeof obj === 'string') {
            return this.evaluate(obj, context);
        }
        if (Array.isArray(obj)) {
            return obj.map((item) => this.evaluateObject(item, context));
        }
        if (obj && typeof obj === 'object') {
            const result = {};
            for (const [key, value] of Object.entries(obj)) {
                result[key] = this.evaluateObject(value, context);
            }
            return result;
        }
        return obj;
    }
    createContext(nodeData) {
        return {
            ...nodeData,
        };
    }
    validateExpressions(parameters, context) {
        try {
            this.evaluateObject(parameters, context);
            return true;
        }
        catch (error) {
            this.logger.warn('Expression validation failed', error);
            return false;
        }
    }
    getAvailableHelpers() {
        const registeredHelpers = Object.keys(this.handlebars.helpers || {});
        return registeredHelpers.filter((helper) => helper.startsWith(PREFIX));
    }
    hasExpression(value) {
        return typeof value === 'string' && value.includes('{{') && value.includes('}}');
    }
    isSingleExpression(value) {
        return typeof value === 'string' && /^{{\s*[^}]+\s*}}$/.test(value.trim());
    }
    evaluateSimpleFunction(functionCall, context) {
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
                    return (0, crypto_1.randomUUID)();
                default: {
                    const template = this.handlebars.compile(`{{${functionCall}}}`, {
                        strict: true,
                        noEscape: true,
                    });
                    return template(context);
                }
            }
        }
        catch (error) {
            this.logger.error('Simple function evaluation failed', error);
            throw error;
        }
    }
    resolvePropertyPath(path, context) {
        if (!/^[a-zA-Z_][a-zA-Z0-9_.]*$/.test(path)) {
            return undefined;
        }
        const parts = path.split('.');
        let current = context;
        for (const part of parts) {
            if (current === null || current === undefined) {
                return undefined;
            }
            if (typeof current !== 'object' || !(part in current)) {
                return undefined;
            }
            current = current[part];
        }
        return current;
    }
    setupHandlebarsHelpers() {
        this.handlebars.registerHelper(`${PREFIX}now`, () => {
            return new Date();
        });
        this.handlebars.registerHelper(`${PREFIX}today`, () => {
            const date = new Date();
            date.setHours(0, 0, 0, 0);
            return date;
        });
        this.handlebars.registerHelper(`${PREFIX}nextDay`, function (...args) {
            const date = args.length > 1 ? args[0] : undefined;
            const baseDate = date instanceof Date ? date : new Date();
            const next = new Date(baseDate);
            next.setDate(next.getDate() + 1);
            return next;
        });
        this.handlebars.registerHelper(`${PREFIX}addDays`, function (...args) {
            const date = args[0];
            const days = args[1];
            if (!(date instanceof Date) || typeof days !== 'number') {
                throw new Error(`${PREFIX}addDays requires a Date and number`);
            }
            const result = new Date(date);
            result.setDate(result.getDate() + days);
            return result;
        });
        this.handlebars.registerHelper(`${PREFIX}concat`, (...args) => {
            const values = args.slice(0, -1);
            return values.join('');
        });
        this.handlebars.registerHelper(`${PREFIX}upper`, function (...args) {
            const str = args[0];
            if (typeof str !== 'string') {
                throw new Error(`${PREFIX}upper requires a string`);
            }
            return str.toUpperCase();
        });
        this.handlebars.registerHelper(`${PREFIX}uuid`, () => {
            return (0, crypto_1.randomUUID)();
        });
        this.handlebars.registerHelper(`${PREFIX}add`, function (...args) {
            const a = args[0];
            const b = args[1];
            if (typeof a !== 'number' || typeof b !== 'number') {
                throw new Error(`${PREFIX}add requires two numbers`);
            }
            return a + b;
        });
        const registeredHelpers = Object.keys(this.handlebars.helpers || {});
        const fnHelpers = registeredHelpers.filter((helper) => helper.startsWith(PREFIX));
        this.logger.log(`Registered ${fnHelpers.length} custom helpers with ${PREFIX} prefix`);
    }
};
exports.ExpressionEvaluatorService = ExpressionEvaluatorService;
exports.ExpressionEvaluatorService = ExpressionEvaluatorService = ExpressionEvaluatorService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], ExpressionEvaluatorService);
//# sourceMappingURL=expression-evaluator.service.js.map