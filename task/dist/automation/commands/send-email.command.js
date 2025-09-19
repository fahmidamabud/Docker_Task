"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var SendEmailCommand_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SendEmailCommand = void 0;
const automation_decorators_1 = require("../automation.decorators");
const send_email_dto_1 = require("../dto/send-email.dto");
let SendEmailCommand = SendEmailCommand_1 = class SendEmailCommand {
    constructor(to, subject, body, template) {
        this.to = to;
        this.subject = subject;
        this.body = body;
        this.template = template;
    }
    static fromDto(dto) {
        return new SendEmailCommand_1(dto.to, dto.subject, dto.body, dto.template);
    }
};
exports.SendEmailCommand = SendEmailCommand;
exports.SendEmailCommand = SendEmailCommand = SendEmailCommand_1 = __decorate([
    (0, automation_decorators_1.AutoRegisterCommand)('sendEmail', send_email_dto_1.SendEmailDto),
    __metadata("design:paramtypes", [String, String, String, String])
], SendEmailCommand);
//# sourceMappingURL=send-email.command.js.map