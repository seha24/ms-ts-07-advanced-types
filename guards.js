"use strict";
//---------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------
//--------------------------------- 90. More on Type Guards
Object.defineProperty(exports, "__esModule", { value: true });
const fileSource = {
    type: 'file',
    path: 'some/path/to/file.csv',
};
const dbSource = {
    type: 'db',
    connectionUrl: 'some-connection-url',
};
function isFile(source) {
    return source.type === 'file';
}
function loadData(source) {
    if (isFile(source)) {
        // source.path; => use that to open the file
        return;
    }
    // source.connectionUrl; => to reach out to database
}
//# sourceMappingURL=guards.js.map