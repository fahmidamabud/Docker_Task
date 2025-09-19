import { Type } from '@nestjs/common';
import { CommandRegistrationMetadata, QueryRegistrationMetadata, CommandConstructorWithDto, QueryConstructorWithDto } from './automation.types';
export declare function AutoRegisterCommand<TDto>(name: string, parametersDto: Type<TDto>): <TCommand extends CommandConstructorWithDto<TDto>>(target: TCommand) => TCommand;
export declare function AutoRegisterQuery<TDto>(name: string, parametersDto: Type<TDto>): <TQuery extends QueryConstructorWithDto<TDto>>(target: TQuery) => TQuery;
export declare function getRegisteredCommands(): Map<string, CommandRegistrationMetadata>;
export declare function getRegisteredQueries(): Map<string, QueryRegistrationMetadata>;
export declare function getCommandMetadata(name: string): CommandRegistrationMetadata | undefined;
export declare function getQueryMetadata(name: string): QueryRegistrationMetadata | undefined;
