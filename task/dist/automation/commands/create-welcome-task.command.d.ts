import { ICommandWithDto } from '../automation.types';
import { CreateWelcomeTaskDto } from '../dto/create-welcome-task.dto';
export declare class CreateWelcomeTaskCommand implements ICommandWithDto<CreateWelcomeTaskDto> {
    readonly customerId: number;
    readonly customerEmail: string;
    readonly priority: string;
    readonly note: string;
    readonly __dtoType?: CreateWelcomeTaskDto;
    constructor(customerId: number, customerEmail: string, priority?: string, note?: string);
    static fromDto(dto: CreateWelcomeTaskDto): CreateWelcomeTaskCommand;
}
