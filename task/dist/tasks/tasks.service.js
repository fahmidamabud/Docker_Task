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
var TasksService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const task_entity_1 = require("../entities/task.entity");
const customer_entity_1 = require("../entities/customer.entity");
const task_type_entity_1 = require("../entities/task-type.entity");
let TasksService = TasksService_1 = class TasksService {
    constructor(taskRepository, customerRepository, taskTypeRepository) {
        this.taskRepository = taskRepository;
        this.customerRepository = customerRepository;
        this.taskTypeRepository = taskTypeRepository;
        this.logger = new common_1.Logger(TasksService_1.name);
    }
    async create(createTaskDto) {
        try {
            const customer = await this.customerRepository.findOne({
                where: { id: createTaskDto.customerId },
            });
            if (!customer) {
                throw new common_1.BadRequestException(`Customer with ID ${createTaskDto.customerId} not found`);
            }
            const taskType = await this.taskTypeRepository.findOne({
                where: { id: createTaskDto.taskTypeId },
            });
            if (!taskType) {
                throw new common_1.BadRequestException(`Task type with ID ${createTaskDto.taskTypeId} not found`);
            }
            const task = this.taskRepository.create({
                ...createTaskDto,
                status: createTaskDto.status || 'pending',
                priority: createTaskDto.priority || 'normal',
            });
            const savedTask = await this.taskRepository.save(task);
            this.logger.log(`Task created with ID: ${savedTask.id}`);
            return this.findOne(savedTask.id);
        }
        catch (error) {
            this.logger.error(`Failed to create task: ${error.message}`);
            throw error;
        }
    }
    async findAll() {
        return this.taskRepository.find({
            relations: ['customer', 'taskType'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const task = await this.taskRepository.findOne({
            where: { id },
            relations: ['customer', 'taskType'],
        });
        if (!task) {
            throw new common_1.NotFoundException(`Task with ID ${id} not found`);
        }
        return task;
    }
    async update(id, updateTaskDto) {
        const task = await this.findOne(id);
        Object.assign(task, updateTaskDto);
        const updatedTask = await this.taskRepository.save(task);
        this.logger.log(`Task updated with ID: ${updatedTask.id}`);
        return this.findOne(updatedTask.id);
    }
    async remove(id) {
        const task = await this.findOne(id);
        await this.taskRepository.remove(task);
        this.logger.log(`Task deleted with ID: ${id}`);
    }
    async findByCustomerId(customerId) {
        const customer = await this.customerRepository.findOne({
            where: { id: customerId },
        });
        if (!customer) {
            throw new common_1.BadRequestException(`Customer with ID ${customerId} not found`);
        }
        return this.taskRepository.find({
            where: { customerId },
            relations: ['customer', 'taskType'],
            order: { createdAt: 'DESC' },
        });
    }
    async findByStatus(status) {
        return this.taskRepository.find({
            where: { status },
            relations: ['customer', 'taskType'],
            order: { createdAt: 'DESC' },
        });
    }
    async findByPriority(priority) {
        return this.taskRepository.find({
            where: { priority },
            relations: ['customer', 'taskType'],
            order: { createdAt: 'DESC' },
        });
    }
    async getTaskStats() {
        const tasks = await this.taskRepository.find();
        const stats = {
            total: tasks.length,
            pending: 0,
            in_progress: 0,
            completed: 0,
            cancelled: 0,
            low: 0,
            normal: 0,
            high: 0,
            urgent: 0,
        };
        tasks.forEach(task => {
            stats[task.status] = stats[task.status] + 1;
            stats[task.priority] = stats[task.priority] + 1;
        });
        return stats;
    }
    async markAsCompleted(id) {
        return this.update(id, { status: 'completed' });
    }
    async markAsInProgress(id) {
        return this.update(id, { status: 'in_progress' });
    }
    async setPriority(id, priority) {
        return this.update(id, { priority });
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = TasksService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __param(1, (0, typeorm_1.InjectRepository)(customer_entity_1.Customer)),
    __param(2, (0, typeorm_1.InjectRepository)(task_type_entity_1.TaskType)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], TasksService);
//# sourceMappingURL=tasks.service.js.map