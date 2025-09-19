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
var AutomationDiscoveryService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutomationDiscoveryService = void 0;
const common_1 = require("@nestjs/common");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const automation_decorators_1 = require("../automation.decorators");
let AutomationDiscoveryService = AutomationDiscoveryService_1 = class AutomationDiscoveryService {
    constructor() {
        this.logger = new common_1.Logger(AutomationDiscoveryService_1.name);
        this.commandFactories = new Map();
        this.queryFactories = new Map();
        this.commandDtos = new Map();
        this.queryDtos = new Map();
    }
    onModuleInit() {
        this.logger.log('Initializing automation discovery service');
        this.discoverAndRegisterCommands();
        this.discoverAndRegisterQueries();
        this.logger.log(`Auto-registered ${this.commandFactories.size} commands and ${this.queryFactories.size} queries`);
    }
    discoverAndRegisterCommands() {
        const registeredCommands = (0, automation_decorators_1.getRegisteredCommands)();
        for (const [name, metadata] of registeredCommands) {
            try {
                this.commandDtos.set(name, metadata.parametersDto);
                this.commandFactories.set(name, metadata.commandClass);
                this.logger.debug(`Successfully registered command: ${name}`);
            }
            catch (error) {
                this.logger.error(`Failed to register command: ${name}`, error);
            }
        }
    }
    discoverAndRegisterQueries() {
        const registeredQueries = (0, automation_decorators_1.getRegisteredQueries)();
        for (const [name, metadata] of registeredQueries) {
            try {
                this.queryDtos.set(name, metadata.parametersDto);
                this.queryFactories.set(name, metadata.queryClass);
                this.logger.debug(`Successfully registered query: ${name}`);
            }
            catch (error) {
                this.logger.error(`Failed to register query: ${name}`, error);
            }
        }
    }
    async validateParameters(type, name, parameters) {
        const dtoClass = type === 'command' ? this.commandDtos.get(name) : this.queryDtos.get(name);
        if (!dtoClass) {
            throw new Error(`No DTO found for ${type}: ${name}`);
        }
        const dtoInstance = (0, class_transformer_1.plainToClass)(dtoClass, parameters);
        const errors = await (0, class_validator_1.validate)(dtoInstance);
        if (errors.length > 0) {
            const errorMessages = errors.map((error) => Object.values(error.constraints || {}).join(', ')).join('; ');
            throw new Error(`Validation failed for ${type} ${name}: ${errorMessages}`);
        }
        return dtoInstance;
    }
    async createCommand(name, parameters) {
        const factory = this.commandFactories.get(name);
        if (!factory) {
            throw new Error(`Command not found: ${name}`);
        }
        const validatedDto = await this.validateParameters('command', name, parameters);
        return factory.fromDto(validatedDto);
    }
    async createQuery(name, parameters) {
        const factory = this.queryFactories.get(name);
        if (!factory) {
            throw new Error(`Query not found: ${name}`);
        }
        const validatedDto = await this.validateParameters('query', name, parameters);
        return factory.fromDto(validatedDto);
    }
    getRegisteredCommands() {
        return Array.from(this.commandFactories.keys());
    }
    getRegisteredQueries() {
        return Array.from(this.queryFactories.keys());
    }
    getRegistryStats() {
        return {
            commands: this.commandFactories.size,
            queries: this.queryFactories.size,
        };
    }
};
exports.AutomationDiscoveryService = AutomationDiscoveryService;
exports.AutomationDiscoveryService = AutomationDiscoveryService = AutomationDiscoveryService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], AutomationDiscoveryService);
//# sourceMappingURL=automation-discovery.service.js.map