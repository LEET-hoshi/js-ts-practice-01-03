interface User {
  id: number;
  name: string;
  age: number;
  isActive: boolean;
}

const users: User[] = [
  { id: 1, name: "Аня", age: 20, isActive: true },
  { id: 2, name: "Борис", age: 17, isActive: false },
  { id: 3, name: "Вера", age: 34, isActive: true },
];

const names = users.map((u) => u.name);                     // string[]
const activeUsers = users.filter((u) => u.isActive);         // User[]
const totalAge = users.reduce((sum, u) => sum + u.age, 0);   // number
const hasMinor = users.some((u) => u.age < 18);              // boolean
const labels = users.map((u) => `${u.name} (${u.age})`);     // string[]

const namesById = users.reduce<Record<number, string>>((acc, u) => {
  acc[u.id] = u.name;
  return acc;
}, {});                                                      // Record<number, string>
// С начальным "0" reduce выполняет конкатенацию строк и возвращает "0201734".

export {  };
