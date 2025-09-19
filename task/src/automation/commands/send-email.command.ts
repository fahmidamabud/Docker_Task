import { ICommandWithDto } from '../automation.types';
import { AutoRegisterCommand } from '../automation.decorators';
import { SendEmailDto } from '../dto/send-email.dto';

@AutoRegisterCommand('sendEmail', SendEmailDto)
export class SendEmailCommand implements ICommandWithDto<SendEmailDto> {
  readonly __dtoType?: SendEmailDto;

  constructor(
    public readonly to: string,
    public readonly subject: string,
    public readonly body: string,
    public readonly template?: string
  ) {}

  static fromDto(dto: SendEmailDto): SendEmailCommand {
    return new SendEmailCommand(dto.to, dto.subject, dto.body, dto.template);
  }
}