import { IEvent, ICommand, IQuery } from '@nestjs/cqrs';
import { Type } from '@nestjs/common';

export interface DomainEvent extends IEvent {
  name: EventNames;
}

export interface EventStategy {
  execute(eventPayload: DomainEvent): Promise<void>;
}

export enum EventNames {
  OrderCreated = 'OrderCreated',
  CustomerRegistered = 'CustomerRegistered',
  PaymentReceived = 'PaymentReceived',
}

export interface WorkflowEventData {
  itemId?: number;
  userId?: number;
  orderId?: number;
  customerId?: number;
  amount?: number;
  status?: string;
  email?: string;
  [key: string]: unknown;
}

export interface DomainEventWithData extends DomainEvent {
  orderId?: number;
  customerId?: number;
  userId?: number;
  amount?: number;
  status?: string;
  email?: string;
}

export interface ExecutionContext {
  [nodeName: string]: {
    data: unknown;
    error?: Error;
  };
}

export interface NodeParameters {
  [key: string]: unknown;
}

export interface WorkflowNodeResult {
  success: boolean;
  data?: unknown;
  error?: Error;
}

export interface NodeTypeHandler {
  pattern: RegExp;
  handler: (node: WorkflowNode, context: ExecutionContext) => Promise<unknown>;
}

export interface WorkflowNode {
  id: string;
  name: string;
  type: string;
  parameters: NodeParameters;
  position: [number, number];
}

export interface WorkflowConnection {
  [nodeName: string]: {
    main: Array<
      Array<{
        node: string;
        type: string;
        index: number;
      }>
    >;
  };
}

export interface WorkflowDefinition {
  id: string;
  name: string;
  active: boolean;
  nodes: WorkflowNode[];
  connections: WorkflowConnection;
}

export enum StrategyNames {
  CreateWelcomeTask = 'CreateWelcomeTask',
  SendConfirmationEmail = 'SendConfirmationEmail',
}

/**
 * Base interface for commands that can be created from DTOs
 */
export interface ICommandWithDto<TDto = unknown> extends ICommand {
  readonly __dtoType?: TDto;
}

/**
 * Base interface for queries that can be created from DTOs
 */
export interface IQueryWithDto<TDto = unknown> extends IQuery {
  readonly __dtoType?: TDto;
}

/**
 * Type for command classes that have a static fromDto method
 */
export interface CommandConstructorWithDto<TDto = unknown, TCommand extends ICommand = ICommand> {
  new (...args: unknown[]): TCommand;
  fromDto(dto: TDto): TCommand;
}

/**
 * Type for query classes that have a static fromDto method
 */
export interface QueryConstructorWithDto<TDto = unknown, TQuery extends IQuery = IQuery> {
  new (...args: unknown[]): TQuery;
  fromDto(dto: TDto): TQuery;
}

/**
 * Interface for command registration metadata
 */
export interface CommandRegistrationMetadata<TDto = unknown> {
  name: string;
  parametersDto: Type<TDto>;
  commandClass: CommandConstructorWithDto<TDto>;
}

/**
 * Interface for query registration metadata
 */
export interface QueryRegistrationMetadata<TDto = unknown> {
  name: string;
  parametersDto: Type<TDto>;
  queryClass: QueryConstructorWithDto<TDto>;
}

/**
 * Interface for factory functions that create command instances
 */
export interface CommandFactory<TDto = unknown> {
  (parameters: TDto): ICommand;
}

/**
 * Interface for factory functions that create query instances
 */
export interface QueryFactory<TDto = unknown> {
  (parameters: TDto): IQuery;
}

/**
 * Metadata storage keys
 */
export const AUTOMATION_COMMAND_METADATA = Symbol('AUTOMATION_COMMAND_METADATA');
export const AUTOMATION_QUERY_METADATA = Symbol('AUTOMATION_QUERY_METADATA');

/**
 * Registry for storing discovered automation components
 */
export interface AutomationRegistry {
  commands: Map<string, CommandRegistrationMetadata>;
  queries: Map<string, QueryRegistrationMetadata>;
}