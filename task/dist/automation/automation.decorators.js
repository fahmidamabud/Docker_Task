"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutoRegisterCommand = AutoRegisterCommand;
exports.AutoRegisterQuery = AutoRegisterQuery;
exports.getRegisteredCommands = getRegisteredCommands;
exports.getRegisteredQueries = getRegisteredQueries;
exports.getCommandMetadata = getCommandMetadata;
exports.getQueryMetadata = getQueryMetadata;
const common_1 = require("@nestjs/common");
const automation_types_1 = require("./automation.types");
function registerAutomationComponent(metadataKey, registryKey, name, metadata, target) {
    (0, common_1.SetMetadata)(metadataKey, metadata)(target);
    if (!Reflect.hasMetadata(registryKey, globalThis)) {
        Reflect.defineMetadata(registryKey, new Map(), globalThis);
    }
    const registryMap = Reflect.getMetadata(registryKey, globalThis);
    registryMap.set(name, metadata);
}
function AutoRegisterCommand(name, parametersDto) {
    return (target) => {
        const metadata = { name, parametersDto, commandClass: target };
        registerAutomationComponent(automation_types_1.AUTOMATION_COMMAND_METADATA, 'automation:commands', name, metadata, target);
        return target;
    };
}
function AutoRegisterQuery(name, parametersDto) {
    return (target) => {
        const metadata = { name, parametersDto, queryClass: target };
        registerAutomationComponent(automation_types_1.AUTOMATION_QUERY_METADATA, 'automation:queries', name, metadata, target);
        return target;
    };
}
function getRegisteredCommands() {
    const commands = Reflect.getMetadata('automation:commands', globalThis);
    return commands || new Map();
}
function getRegisteredQueries() {
    const queries = Reflect.getMetadata('automation:queries', globalThis);
    return queries || new Map();
}
function getCommandMetadata(name) {
    const commands = getRegisteredCommands();
    return commands.get(name);
}
function getQueryMetadata(name) {
    const queries = getRegisteredQueries();
    return queries.get(name);
}
//# sourceMappingURL=automation.decorators.js.map