import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';
import { getRegisteredCommands, getRegisteredQueries } from '../automation.decorators';
import { CommandConstructorWithDto, QueryConstructorWithDto } from '../automation.types';
import { ICommand, IQuery } from '@nestjs/cqrs';

@Injectable()
export class AutomationDiscoveryService implements OnModuleInit {
  private readonly logger = new Logger(AutomationDiscoveryService.name);
  private readonly commandFactories = new Map<string, CommandConstructorWithDto>();
  private readonly queryFactories = new Map<string, QueryConstructorWithDto>();
  private readonly commandDtos = new Map<string, new () => unknown>();
  private readonly queryDtos = new Map<string, new () => unknown>();

  constructor() {}

  onModuleInit(): void {
    this.logger.log('Initializing automation discovery service');
    this.discoverAndRegisterCommands();
    this.discoverAndRegisterQueries();
    this.logger.log(`Auto-registered ${this.commandFactories.size} commands and ${this.queryFactories.size} queries`);
  }

  private discoverAndRegisterCommands(): void {
    const registeredCommands = getRegisteredCommands();

    for (const [name, metadata] of registeredCommands) {
      try {
        // Store DTO class for validation
        this.commandDtos.set(name, metadata.parametersDto);

        // Store command constructor with fromDto method
        this.commandFactories.set(name, metadata.commandClass);

        this.logger.debug(`Successfully registered command: ${name}`);
      } catch (error) {
        this.logger.error(`Failed to register command: ${name}`, error);
      }
    }
  }

  private discoverAndRegisterQueries(): void {
    const registeredQueries = getRegisteredQueries();

    for (const [name, metadata] of registeredQueries) {
      try {
        // Store DTO class for validation
        this.queryDtos.set(name, metadata.parametersDto);

        // Store query constructor with fromDto method
        this.queryFactories.set(name, metadata.queryClass);

        this.logger.debug(`Successfully registered query: ${name}`);
      } catch (error) {
        this.logger.error(`Failed to register query: ${name}`, error);
      }
    }
  }

  /**
   * Validate parameters using the registered DTO
   */
  async validateParameters(type: 'command' | 'query', name: string, parameters: unknown): Promise<unknown> {
    const dtoClass = type === 'command' ? this.commandDtos.get(name) : this.queryDtos.get(name);

    if (!dtoClass) {
      throw new Error(`No DTO found for ${type}: ${name}`);
    }

    // Transform plain object to DTO instance
    const dtoInstance = plainToClass(dtoClass, parameters as Record<string, unknown>);

    // Validate the DTO instance
    const errors = await validate(dtoInstance as object);

    if (errors.length > 0) {
      const errorMessages = errors.map((error) => Object.values(error.constraints || {}).join(', ')).join('; ');
      throw new Error(`Validation failed for ${type} ${name}: ${errorMessages}`);
    }

    return dtoInstance;
  }

  /**
   * Create a command instance from validated parameters
   */
  async createCommand(name: string, parameters: unknown): Promise<ICommand> {
    const factory = this.commandFactories.get(name);
    if (!factory) {
      throw new Error(`Command not found: ${name}`);
    }

    // Validate parameters first
    const validatedDto = await this.validateParameters('command', name, parameters);

    // Create command instance using the factory's fromDto method
    return factory.fromDto(validatedDto);
  }

  /**
   * Create a query instance from validated parameters
   */
  async createQuery(name: string, parameters: unknown): Promise<IQuery> {
    const factory = this.queryFactories.get(name);
    if (!factory) {
      throw new Error(`Query not found: ${name}`);
    }

    // Validate parameters first
    const validatedDto = await this.validateParameters('query', name, parameters);

    // Create query instance using the factory's fromDto method
    return factory.fromDto(validatedDto);
  }

  /**
   * Get list of registered commands
   */
  getRegisteredCommands(): string[] {
    return Array.from(this.commandFactories.keys());
  }

  /**
   * Get list of registered queries
   */
  getRegisteredQueries(): string[] {
    return Array.from(this.queryFactories.keys());
  }

  /**
   * Get registry statistics
   */
  getRegistryStats(): { queries: number; commands: number } {
    return {
      commands: this.commandFactories.size,
      queries: this.queryFactories.size,
    };
  }
}