"use strict";
//---------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------
//--------------------------------- 94. Function Overloads + 95. Working with Function Overloads
//---1
// function getLength(val: string | any[]) {
//   if (typeof val === 'string') {
//     const numberOfWords = val.split(' ').length;
//     return `${numberOfWords} words`;
//   }
//   return val.length;
// }
Object.defineProperty(exports, "__esModule", { value: true });
// const numberOfWords = getLength('this is a string') as string;
// console.log(numberOfWords.length);
// const numItems = getLength(['cooking', 'coding', 0]) as number;
// console.log(numItems);
//---2
// function getLength(val: any[]): number;
// function getLength(val: string): string;
// function getLength(val: string | any[]) {
//   if (typeof val === 'string') {
//     const numberOfWords = val.split(' ').length;
//     return `${numberOfWords} words`;
//   }
//   return val.length;
// }
// const numberOfWords = getLength('this is a string');
// console.log(numberOfWords.length);
// const numItems = getLength(['cooking', 'coding', 0]);
// console.log(numItems);
//# sourceMappingURL=functions.js.map