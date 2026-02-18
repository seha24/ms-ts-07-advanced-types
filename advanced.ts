//---------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------
//---------------------------------------------------------------------------------------------------------
//--------------------------------- 96. Making Sense of Index Types

type DataStore = {
  [prop: string]: number | string | boolean;
};

// type DataStore = {
//   [prop: string | symbol | number]: number | string | boolean;
// };

let store: DataStore = {};

store.id = 5;
store.isOpen = true;
store.role = 'admin';

console.log(store);
