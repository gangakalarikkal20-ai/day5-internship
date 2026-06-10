export class Task {

    constructor(title, description, status = "Pending", priority) {

        if(!title){
            throw new Error("Task title is required");
        }

        if(!description){
            throw new Error("Task description is required");
        }

        this.title = title;
        this.description = description;
        this.status = status;
        this.priority = priority;
    }

    complete(){
        this.status = "Completed";
    }

    toString(){
        return `
            <h3>${this.title}</h3>
            <p>Description: ${this.description}</p>
            <p>Priority: ${this.priority}</p>
            <p>Status: ${this.status}</p>
        `;
    }
}
