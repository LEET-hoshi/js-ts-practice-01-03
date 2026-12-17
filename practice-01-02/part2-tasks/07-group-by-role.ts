interface User { name: string; role: "admin" | "user" | "guest" }
function groupByRole(users: readonly User[]): Partial<Record<User["role"], User[]>> {
  return users.reduce<Partial<Record<User["role"], User[]>>>((acc, user) => {
    acc[user.role] = [...(acc[user.role] ?? []), user];
    return acc;
  }, {});
}

export { groupByRole };
