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
var CreateWelcomeTaskCommand_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateWelcomeTaskCommand = void 0;
const automation_decorators_1 = require("../automation.decorators");
const create_welcome_task_dto_1 = require("../dto/create-welcome-task.dto");
let CreateWelcomeTaskCommand = CreateWelcomeTaskCommand_1 = class CreateWelcomeTaskCommand {
    constructor(customerId, customerEmail, priority = 'normal', note = 'Welcome new customer') {
        this.customerId = customerId;
        this.customerEmail = customerEmail;
        this.priority = priority;
        this.note = note;
    }
    static fromDto(dto) {
        return new CreateWelcomeTaskCommand_1(dto.customerId, dto.customerEmail, dto.priority || 'normal', dto.note || 'Welcome new customer');
    }
};
exports.CreateWelcomeTaskCommand = CreateWelcomeTaskCommand;
exports.CreateWelcomeTaskCommand = CreateWelcomeTaskCommand = CreateWelcomeTaskCommand_1 = __decorate([
    (0, automation_decorators_1.AutoRegisterCommand)('createWelcomeTask', create_welcome_task_dto_1.CreateWelcomeTaskDto),
    __metadata("design:paramtypes", [Number, String, String, String])
], CreateWelcomeTaskCommand);
//# sourceMappingURL=create-welcome-task.command.js.map