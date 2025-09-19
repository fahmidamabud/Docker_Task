import { ICommandWithDto } from '../automation.types';
import { AutoRegisterCommand } from '../automation.decorators';
import { CreateWelcomeTaskDto } from '../dto/create-welcome-task.dto';

@AutoRegisterCommand('createWelcomeTask', CreateWelcomeTaskDto)
export class CreateWelcomeTaskCommand implements ICommandWithDto<CreateWelcomeTaskDto> {
  readonly __dtoType?: CreateWelcomeTaskDto;

  constructor(
    public readonly customerId: number,
    public readonly customerEmail: string,
    public readonly priority: string = 'normal',
    public readonly note: string = 'Welcome new customer'
  ) {}

  static fromDto(dto: CreateWelcomeTaskDto): CreateWelcomeTaskCommand {
    return new CreateWelcomeTaskCommand(
      dto.customerId,
      dto.customerEmail,
      dto.priority || 'normal',
      dto.note || 'Welcome new customer'
    );
  }
}