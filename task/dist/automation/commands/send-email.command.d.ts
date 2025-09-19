import { ICommandWithDto } from '../automation.types';
import { SendEmailDto } from '../dto/send-email.dto';
export declare class SendEmailCommand implements ICommandWithDto<SendEmailDto> {
    readonly to: string;
    readonly subject: string;
    readonly body: string;
    readonly template?: string;
    readonly __dtoType?: SendEmailDto;
    constructor(to: string, subject: string, body: string, template?: string);
    static fromDto(dto: SendEmailDto): SendEmailCommand;
}
