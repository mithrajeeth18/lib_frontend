export class PersonModel {
    
    pid: number;
    name: string;
    age: number;

    
    constructor(pid: number,name: string,age: number)
    {
        this.pid = pid;
        this.age = age;
        this.name = name;
    }
}