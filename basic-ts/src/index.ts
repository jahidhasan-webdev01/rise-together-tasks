// Primitive Data Types
const companyName: string = "Rise Together";
const yearNow: number = 2026;
const isProfessional: boolean = true;

// Array
const players: string[] = ["Messi", "Ronaldo", "Neymar"];
const scores: number[] = [5, 2, 0];

players.push("Mbappe");
scores.push(4);
// scores.push("Ten")
// Argument of type 'string' is not assignable to parameter of type 'number'.

// Object
const mySelf: {
    name: string;
    readonly email: string;
    age: number;
    isMarried: boolean;
    nid?: string;
} = {
    name: "Jahid",
    email: "jahidhasan.webdev01@gmail.com",
    age: 12,
    isMarried: false,
    nid: 'bd255105'
}

mySelf.isMarried = true;
// mySelf.email = "email@gmail.com" 
// Cannot assign to 'email' because it is a read-only property.

// Function
const sum = (a: number, b: number): number => {
    return a + b;
}
console.log(sum(5, 10));

// Type
type Player = {
    name: string;
    age: number;
    hasWonWorldCup: boolean;
}

const messi: Player = {
    name: "Messi",
    age: 39,
    hasWonWorldCup: true
}

// Interface
interface User {
    name: string;
    readonly id: string;
    address: string;
}

interface Student extends User {
    isRegular: boolean;
    cgpa: number
}

interface Teacher extends User {
    isSenior: boolean;
    contactNumber: string
}

const jahid: Student = {
    name: "Jahid",
    id: "ABC191",
    address: "Dhaka, Bangladesh",
    isRegular: true,
    cgpa: 3
}

const naim: Teacher = {
    name: "Naim",
    id: "GX24a4",
    address: "New York, USA",
    isSenior: true,
    contactNumber: "01XXXXXXXXX"
}

// Generics
const getValue = <T>(value: T): T => {
    return value;
}
console.log(getValue("Hello"));