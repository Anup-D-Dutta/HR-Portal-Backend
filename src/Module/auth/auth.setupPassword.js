const bcrypt = require("bcrypt");

const user =
await findUserByToken(token);

user.PasswordHash =
await bcrypt.hash(password,10);

user.IsPasswordSet = true;

user.ResetToken = null;
user.ResetTokenExpiry = null;

await user.save();