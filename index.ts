// basic types
let id: number = 5
let company: string =  'My man'
let isPublished: boolean = true
let x: any = 'Hello'

let ids: number[] = [1, 2, 4, 3]
let arr: any[] = [1, true, 'Hello']

//Tuple
let person: [number, string, boolean] = [1, 'Brad', true]
//Tuple Array
let employee: [number, string] []

employee = [
    [18, 'Enny'],
    [20, 'Chubs'],
    [21, 'Savage'],
]

// Union
let pid: string | number

pid = '22'

// Enum
enum Direction1 {
    Up = 1, 
    Down,
    Left,
    Right,
}

console.log('Direction1', Direction1.Up)

enum Direction2 {
    Up = 'Up', 
    Down= 'Down',
    Left= 'Left',
    Right= 'Right',
}

console.log('Direction2', Direction2.Up)

//objects
type User = {
    id: number
    name: string
}

const user: User = {
    id: 1,
    name: 'Ototo',
}

// Type Assertion
let cid: any = 1
// let customerId = <number>cid
let customerId = cid as number

// Functions
function addNum(x: number, y: number): number {
    return x + y
}

console.log('addNum', addNum(1, 2))

// Void
function log(message: string | number): void {
    console.log(message)
}

// Interfaces 
interface UserInterface {
    readonly id: number
    name: string
    age?: number
}

const user1: UserInterface = {
    id: 1,
    name: 'Ototo',
}

interface MathFunc {
    (x: number, y: number): number
}

const add: MathFunc = (x: number, y: number): number => x + y
const sub: MathFunc = (x: number, y: number): number => x - y
// cant use an interface in the way below
type Point = number | string
const p1: Point = 1

interface PersonInterface {
    readonly id: number
    name: string
    age?: number
    register() : string
}

// Classes
class Person implements PersonInterface {
    id: number
    name: string

    // constructor is a method
    constructor(id: number, name: string) {
        this.id = id
        this.name = name
    }

    register() {
        return`${this.name} is now registered`
    }
}

const Him = new Person(1, 'Cristiano')
const Reflection = new Person(2, 'Marada')

console.log('Constructor', Him, Reflection)

// Subclasses
class Employee extends Person {
    position: string

    constructor(id: number, name: string, position: string) {
        super(id, name)    // super is used inside a class to refer to its parent or superclass
        this.position = position
    }
}

const emp = new Employee(3, 'Sham', 'Developer')
console.log(emp.register)

// Generics
function getArray<T>(items: T[]): T[] {
    return new Array().concat(items)
}

let numArray = getArray<number>([1, 2, 3, 4])
let strArray = getArray<String>(['Nuno', 'Espirito', 'Santos'])

numArray.push(1)