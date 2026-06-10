import { Task } from "./task.js";

export class PriorityTask extends Task {

    constructor(
        title,
        description,
        status,
        priority,
        dueDate
    ){

        super(
            title,
            description,
            status,
            priority
        );

        if(!dueDate){
            throw new Error("Due date is required");
        }

        this.dueDate = dueDate;
    }

    toString(){

        return `
            ${super.toString()}
            <p>
                Due Date:
                ${new Date(this.dueDate).toLocaleDateString()}
            </p>
        `;
    }
}
