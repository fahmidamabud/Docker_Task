"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentReceivedEvent = void 0;
const automation_types_1 = require("../automation.types");
const event_registry_1 = require("./event-registry");
class PaymentReceivedEvent {
    constructor(orderId, customerId, amount, status = 'completed') {
        this.orderId = orderId;
        this.customerId = customerId;
        this.amount = amount;
        this.status = status;
        this.name = automation_types_1.EventNames.PaymentReceived;
    }
}
exports.PaymentReceivedEvent = PaymentReceivedEvent;
(0, event_registry_1.registerEvent)(PaymentReceivedEvent);
//# sourceMappingURL=payment-received.event.js.map