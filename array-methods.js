// Tasks from https://javascript.info/array-methods#tasks

// Map to names. Turn an array of user objects into an array of their names.
{
  const john = { name: "John", age: 25 };
  const pete = { name: "Pete", age: 30 };
  const mary = { name: "Mary", age: 28 };

  const users = [john, pete, mary];
  const names = users.map((user) => user.name);

  console.log(names); // [ 'John', 'Pete', 'Mary' ]
}
