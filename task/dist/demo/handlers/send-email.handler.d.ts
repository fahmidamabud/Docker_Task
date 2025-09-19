import { ICommandHandler } from '@nestjs/cqrs';
import { SendEmailCommand } from '../../automation/commands/send-email.command';
export declare class SendEmailHandler implements ICommandHandler<SendEmailCommand> {
    private readonly logger;
    execute(command: SendEmailCommand): Promise<void>;
}
