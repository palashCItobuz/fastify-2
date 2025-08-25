/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('users').del();
  const password1 = await bcrypt.hash('Itobuz#1234', 10);
  const password2 = await bcrypt.hash('Itobuz#1234', 10);

  await knex('users').insert([
    {
      email: 'alice@example.com',
      password_hash: password1,
      name: 'Visit Too'
    },
    {
      email: 'bob@example.com',
      password_hash: password2,
      name: 'Bob Carnighan'
    }
  ]);
};
