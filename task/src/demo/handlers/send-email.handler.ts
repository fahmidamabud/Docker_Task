import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Logger } from '@nestjs/common';
import { SendEmailCommand } from '../../automation/commands/send-email.command';

@CommandHandler(SendEmailCommand)
export class SendEmailHandler implements ICommandHandler<SendEmailCommand> {
  private readonly logger = new Logger(SendEmailHandler.name);

  async execute(command: SendEmailCommand): Promise<void> {
    this.logger.log(`Sending email to ${command.to}: ${command.subject}`);
    
    // In a real implementation, this would send an actual email
    // For the demo, we'll just log the email details
    this.logger.log(`EMAIL SENT:
      To: ${command.to}
      Subject: ${command.subject}
      Body: ${command.body}
      Template: ${command.template || 'default'}
    `);

    // Simulate some processing time
    await new Promise(resolve => setTimeout(resolve, 100));

    this.logger.log(`Successfully sent email to ${command.to}`);
  }
}