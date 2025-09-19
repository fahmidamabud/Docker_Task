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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var TaskTypesController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskTypesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const task_types_service_1 = require("./task-types.service");
const create_task_type_dto_1 = require("./dto/create-task-type.dto");
const update_task_type_dto_1 = require("./dto/update-task-type.dto");
let TaskTypesController = TaskTypesController_1 = class TaskTypesController {
    constructor(taskTypesService) {
        this.taskTypesService = taskTypesService;
        this.logger = new common_1.Logger(TaskTypesController_1.name);
    }
    async create(createTaskTypeDto) {
        try {
            return await this.taskTypesService.create(createTaskTypeDto);
        }
        catch (error) {
            this.logger.error('Failed to create task type', error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('Failed to create task type', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async findAll() {
        try {
            return await this.taskTypesService.findAll();
        }
        catch (error) {
            this.logger.error('Failed to retrieve task types', error);
            throw new common_1.HttpException('Failed to retrieve task types', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async findOne(id) {
        try {
            return await this.taskTypesService.findOne(id);
        }
        catch (error) {
            this.logger.error(`Failed to retrieve task type ${id}`, error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('Failed to retrieve task type', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async update(id, updateTaskTypeDto) {
        try {
            return await this.taskTypesService.update(id, updateTaskTypeDto);
        }
        catch (error) {
            this.logger.error(`Failed to update task type ${id}`, error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('Failed to update task type', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async remove(id) {
        try {
            await this.taskTypesService.remove(id);
            return { message: `Task type ${id} deleted successfully` };
        }
        catch (error) {
            this.logger.error(`Failed to delete task type ${id}`, error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('Failed to delete task type', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getStats(id) {
        try {
            return await this.taskTypesService.getTaskTypeStats(id);
        }
        catch (error) {
            this.logger.error(`Failed to retrieve task type stats ${id}`, error);
            if (error instanceof common_1.HttpException) {
                throw error;
            }
            throw new common_1.HttpException('Failed to retrieve task type statistics', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
exports.TaskTypesController = TaskTypesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new task type' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Task type created successfully' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Bad request' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'Task type already exists' }),
    __param(0, (0, common_1.Body)(common_1.ValidationPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_task_type_dto_1.CreateTaskTypeDto]),
    __metadata("design:returntype", Promise)
], TaskTypesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all task types' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of task types' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], TaskTypesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a task type by ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Task type ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Task type found' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Task type not found' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TaskTypesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a task type' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Task type ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Task type updated successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Task type not found' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'Name already exists' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)(common_1.ValidationPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_task_type_dto_1.UpdateTaskTypeDto]),
    __metadata("design:returntype", Promise)
], TaskTypesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a task type' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Task type ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Task type deleted successfully' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Task type not found' }),
    (0, swagger_1.ApiResponse)({ status: 409, description: 'Cannot delete - has associated tasks' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TaskTypesController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)(':id/stats'),
    (0, swagger_1.ApiOperation)({ summary: 'Get task type statistics' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Task type ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Task type statistics' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Task type not found' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TaskTypesController.prototype, "getStats", null);
exports.TaskTypesController = TaskTypesController = TaskTypesController_1 = __decorate([
    (0, swagger_1.ApiTags)('Task Types'),
    (0, common_1.Controller)('task-types'),
    __metadata("design:paramtypes", [task_types_service_1.TaskTypesService])
], TaskTypesController);
//# sourceMappingURL=task-types.controller.js.map