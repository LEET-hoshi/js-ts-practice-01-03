function groupByRole(users                 )                                        {
  return users.reduce                                       ((acc, user) => {
    acc[user.role] = [...(acc[user.role] ?? []), user];
    return acc;
  }, {});
}

export { groupByRole };
