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

// Map to objects. Build new objects with a fullName made from name and surname.
// The round brackets around the object matter. Without them the arrow function
// reads the curly braces as a function body, not as an object.
{
  const john = { name: "John", surname: "Smith", id: 1 };
  const pete = { name: "Pete", surname: "Hunt", id: 2 };
  const mary = { name: "Mary", surname: "Key", id: 3 };

  const users = [john, pete, mary];
  const usersMapped = users.map((user) => ({
    fullName: `${user.name} ${user.surname}`,
    id: user.id,
  }));

  console.log(usersMapped[0].id); // 1
  console.log(usersMapped[0].fullName); // John Smith
  console.log(usersMapped);
}

// Sort users by age. sort changes the original array in place.
// The compare function returns a negative number when a should come first.
{
  function sortByAge(users) {
    users.sort((a, b) => a.age - b.age);
  }

  const john = { name: "John", age: 25 };
  const pete = { name: "Pete", age: 30 };
  const mary = { name: "Mary", age: 28 };

  const users = [pete, john, mary];
  sortByAge(users);

  console.log(users[0].name); // John
  console.log(users[1].name); // Mary
  console.log(users[2].name); // Pete
}

// Get average age. reduce adds up the ages, then the total is divided by the number of users.
{
  function getAverageAge(users) {
    const totalAge = users.reduce((total, user) => total + user.age, 0);
    return totalAge / users.length;
  }

  const john = { name: "John", age: 25 };
  const pete = { name: "Pete", age: 30 };
  const mary = { name: "Mary", age: 29 };

  const users = [john, pete, mary];

  console.log(getAverageAge(users)); // (25 + 30 + 29) / 3 = 28
}

// Create keyed object from array. Turn an array of users into one object,
// with each user's id as the key. Looking a user up by id is then instant.
{
  function groupById(users) {
    return users.reduce((usersById, user) => {
      usersById[user.id] = user;
      return usersById;
    }, {});
  }

  const users = [
    { id: "john", name: "John Smith", age: 20 },
    { id: "ann", name: "Ann Smith", age: 24 },
    { id: "pete", name: "Pete Peterson", age: 31 },
  ];

  const usersById = groupById(users);

  console.log(usersById);
  console.log(usersById.ann.name); // Ann Smith
}
