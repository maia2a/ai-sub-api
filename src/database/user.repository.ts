export const getUserById = async (db: any, id: string) => {
  return db.get("SELECT * FROM users WHERE id = ?", [id]);
};

export const updateUser = async (db: any, user: any) => {
  return db.run(
    `UPDATE users SET requestsToday = ?, lastRequestDate = ? WHERE id = ?`,
    [user.requestsToday, user.lastRequestDate, user.id],
  );
};
