import { OnModuleInit } from '@nestjs/common';
import { ICommand, IQuery } from '@nestjs/cqrs';
export declare class AutomationDiscoveryService implements OnModuleInit {
    private readonly logger;
    private readonly commandFactories;
    private readonly queryFactories;
    private readonly commandDtos;
    private readonly queryDtos;
    constructor();
    onModuleInit(): void;
    private discoverAndRegisterCommands;
    private discoverAndRegisterQueries;
    validateParameters(type: 'command' | 'query', name: string, parameters: unknown): Promise<unknown>;
    createCommand(name: string, parameters: unknown): Promise<ICommand>;
    createQuery(name: string, parameters: unknown): Promise<IQuery>;
    getRegisteredCommands(): string[];
    getRegisteredQueries(): string[];
    getRegistryStats(): {
        queries: number;
        commands: number;
    };
}
