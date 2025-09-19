"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var SendEmailHandler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SendEmailHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const common_1 = require("@nestjs/common");
const send_email_command_1 = require("../../automation/commands/send-email.command");
let SendEmailHandler = SendEmailHandler_1 = class SendEmailHandler {
    constructor() {
        this.logger = new common_1.Logger(SendEmailHandler_1.name);
    }
    async execute(command) {
        this.logger.log(`Sending email to ${command.to}: ${command.subject}`);
        this.logger.log(`EMAIL SENT:
      To: ${command.to}
      Subject: ${command.subject}
      Body: ${command.body}
      Template: ${command.template || 'default'}
    `);
        await new Promise(resolve => setTimeout(resolve, 100));
        this.logger.log(`Successfully sent email to ${command.to}`);
    }
};
exports.SendEmailHandler = SendEmailHandler;
exports.SendEmailHandler = SendEmailHandler = SendEmailHandler_1 = __decorate([
    (0, cqrs_1.CommandHandler)(send_email_command_1.SendEmailCommand)
], SendEmailHandler);
//# sourceMappingURL=send-email.handler.js.map