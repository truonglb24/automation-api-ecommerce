const { z } = require('zod');

const HealthSchema = z.object({
  status: z.string(),
});

const UserSchema = z.object({
  id: z.union([z.number(), z.string()]),
  name: z.string(),
  email: z.string().email().optional(),
});

const UsersSchema = z.array(UserSchema);

module.exports = { HealthSchema, UserSchema, UsersSchema };

