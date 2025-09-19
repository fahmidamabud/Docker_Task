import { SetMetadata, Type } from '@nestjs/common';
import {
  AUTOMATION_COMMAND_METADATA,
  AUTOMATION_QUERY_METADATA,
  CommandRegistrationMetadata,
  QueryRegistrationMetadata,
  CommandConstructorWithDto,
  QueryConstructorWithDto,
} from './automation.types';

/**
 * A helper function to register metadata and add it to a global registry.
 * @param metadataKey - The symbol used as a key for NestJS metadata.
 * @param registryKey - The string key for the global registry map.
 * @param name - The name of the component to register.
 * @param metadata - The metadata object to store.
 * @param target - The class constructor to which metadata will be attached.
 */
function registerAutomationComponent<TMetadata>(
  metadataKey: symbol,
  registryKey: string,
  name: string,
  metadata: TMetadata,
  target: Type,
) {
  SetMetadata(metadataKey, metadata)(target);

  if (!Reflect.hasMetadata(registryKey, globalThis)) {
    Reflect.defineMetadata(registryKey, new Map<string, TMetadata>(), globalThis);
  }
  const registryMap = Reflect.getMetadata(registryKey, globalThis) as Map<string, TMetadata>;
  registryMap.set(name, metadata);
}

/**
 * Decorator to automatically register a command for workflow automation.
 * Usage: @AutoRegisterCommand('commandName', CommandDto)
 *
 * @param name - The name used to identify this command in workflows.
 * @param parametersDto - The DTO class used for parameter validation.
 */
export function AutoRegisterCommand<TDto>(
  name: string,
  parametersDto: Type<TDto>,
): <TCommand extends CommandConstructorWithDto<TDto>>(target: TCommand) => TCommand {
  return (target) => {
    const metadata: CommandRegistrationMetadata<TDto> = { name, parametersDto, commandClass: target };
    registerAutomationComponent(AUTOMATION_COMMAND_METADATA, 'automation:commands', name, metadata, target);
    return target;
  };
}

/**
 * Decorator to automatically register a query for workflow automation.
 * Usage: @AutoRegisterQuery('queryName', QueryDto)
 *
 * @param name - The name used to identify this query in workflows.
 * @param parametersDto - The DTO class used for parameter validation.
 */
export function AutoRegisterQuery<TDto>(
  name: string,
  parametersDto: Type<TDto>,
): <TQuery extends QueryConstructorWithDto<TDto>>(target: TQuery) => TQuery {
  return (target) => {
    const metadata: QueryRegistrationMetadata<TDto> = { name, parametersDto, queryClass: target };
    registerAutomationComponent(AUTOMATION_QUERY_METADATA, 'automation:queries', name, metadata, target);
    return target;
  };
}

/**
 * Get all registered command metadata
 */
export function getRegisteredCommands(): Map<string, CommandRegistrationMetadata> {
  const commands = Reflect.getMetadata('automation:commands', globalThis) as
    | Map<string, CommandRegistrationMetadata>
    | undefined;

  return commands || new Map<string, CommandRegistrationMetadata>();
}

/**
 * Get all registered query metadata
 */
export function getRegisteredQueries(): Map<string, QueryRegistrationMetadata> {
  const queries = Reflect.getMetadata('automation:queries', globalThis) as
    | Map<string, QueryRegistrationMetadata>
    | undefined;

  return queries || new Map<string, QueryRegistrationMetadata>();
}

/**
 * Get command metadata by name
 */
export function getCommandMetadata(name: string): CommandRegistrationMetadata | undefined {
  const commands = getRegisteredCommands();
  return commands.get(name);
}

/**
 * Get query metadata by name
 */
export function getQueryMetadata(name: string): QueryRegistrationMetadata | undefined {
  const queries = getRegisteredQueries();
  return queries.get(name);
}