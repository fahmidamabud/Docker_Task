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
var TaskTypesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskTypesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const task_type_entity_1 = require("../entities/task-type.entity");
let TaskTypesService = TaskTypesService_1 = class TaskTypesService {
    constructor(taskTypeRepository) {
        this.taskTypeRepository = taskTypeRepository;
        this.logger = new common_1.Logger(TaskTypesService_1.name);
    }
    async create(createTaskTypeDto) {
        try {
            const existingTaskType = await this.taskTypeRepository.findOne({
                where: { name: createTaskTypeDto.name },
            });
            if (existingTaskType) {
                throw new common_1.ConflictException(`Task type with name ${createTaskTypeDto.name} already exists`);
            }
            const taskType = this.taskTypeRepository.create(createTaskTypeDto);
            const savedTaskType = await this.taskTypeRepository.save(taskType);
            this.logger.log(`Task type created with ID: ${savedTaskType.id}`);
            return savedTaskType;
        }
        catch (error) {
            this.logger.error(`Failed to create task type: ${error.message}`);
            throw error;
        }
    }
    async findAll() {
        return this.taskTypeRepository.find({
            relations: ['tasks'],
            order: { createdAt: 'ASC' },
        });
    }
    async findOne(id) {
        const taskType = await this.taskTypeRepository.findOne({
            where: { id },
            relations: ['tasks'],
        });
        if (!taskType) {
            throw new common_1.NotFoundException(`Task type with ID ${id} not found`);
        }
        return taskType;
    }
    async update(id, updateTaskTypeDto) {
        const taskType = await this.findOne(id);
        if (updateTaskTypeDto.name && updateTaskTypeDto.name !== taskType.name) {
            const existingTaskType = await this.taskTypeRepository.findOne({
                where: { name: updateTaskTypeDto.name },
            });
            if (existingTaskType) {
                throw new common_1.ConflictException(`Task type with name ${updateTaskTypeDto.name} already exists`);
            }
        }
        Object.assign(taskType, updateTaskTypeDto);
        const updatedTaskType = await this.taskTypeRepository.save(taskType);
        this.logger.log(`Task type updated with ID: ${updatedTaskType.id}`);
        return updatedTaskType;
    }
    async remove(id) {
        const taskType = await this.findOne(id);
        if (taskType.tasks && taskType.tasks.length > 0) {
            throw new common_1.ConflictException(`Cannot delete task type ${taskType.name} as it has associated tasks`);
        }
        await this.taskTypeRepository.remove(taskType);
        this.logger.log(`Task type deleted with ID: ${id}`);
    }
    async findByName(name) {
        return this.taskTypeRepository.findOne({
            where: { name },
        });
    }
    async getTaskTypeStats(id) {
        const taskType = await this.taskTypeRepository.findOne({
            where: { id },
            relations: ['tasks'],
        });
        if (!taskType) {
            throw new common_1.NotFoundException(`Task type with ID ${id} not found`);
        }
        const totalTasks = taskType.tasks?.length || 0;
        const pendingTasks = taskType.tasks?.filter(task => task.status === 'pending').length || 0;
        const completedTasks = taskType.tasks?.filter(task => task.status === 'completed').length || 0;
        const inProgressTasks = taskType.tasks?.filter(task => task.status === 'in_progress').length || 0;
        return {
            totalTasks,
            pendingTasks,
            completedTasks,
            inProgressTasks,
        };
    }
};
exports.TaskTypesService = TaskTypesService;
exports.TaskTypesService = TaskTypesService = TaskTypesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(task_type_entity_1.TaskType)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], TaskTypesService);
//# sourceMappingURL=task-types.service.js.map