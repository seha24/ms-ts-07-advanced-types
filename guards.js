"use strict";
//---------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------
//--------------------------------- 90. More on Type Guards
Object.defineProperty(exports, "__esModule", { value: true });
// type FileSource = { path: string };
// const fileSource: FileSource = {
//   path: 'some/path/to/file.csv',
// };
// type DBSource = { connectionUrl: string };
// const dbSource: DBSource = {
//   connectionUrl: 'some-connection-url',
// };
// type Source = FileSource | DBSource;
// function loadData(source: Source) {
//   if ('path' in source) {
//     // source.path; => use that to open the file
//     return;
//   }
//   // source.connectionUrl; => to reach out to database
// }
//---------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------
//--------------------------------- 91. Discriminated Unions
// type FileSource = { type: 'file'; path: string };
// const fileSource: FileSource = {
//   type: 'file',
//   path: 'some/path/to/file.csv',
// };
// type DBSource = { type: 'db'; connectionUrl: string };
// const dbSource: DBSource = {
//   type: 'db',
//   connectionUrl: 'some-connection-url',
// };
// type Source = FileSource | DBSource;
// function isFile(source: Source) {
//   return source.type === 'file';
// }
// function loadData(source: Source) {
//   if (isFile(source)) {
//     // source.path; => use that to open the file
//     return;
//   }
//   // source.connectionUrl; => to reach out to database
// }
//---------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------
//--------------------------------- 92. Type Guards via instanceof
class User {
    name;
    constructor(name) {
        this.name = name;
    }
    join() {
        // ...
    }
}
class Admin {
    constructor(permissions) { }
    scan() {
        // ...
    }
}
const user = new User('Max');
const admin = new Admin(['ban', 'restore']);
function init(entity) {
    if (entity instanceof User) {
        entity.join();
        return;
    }
    entity.scan();
}
//# sourceMappingURL=guards.js.map