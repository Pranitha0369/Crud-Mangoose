
import mongoose from 'mongoose';

const uri = 'mongodb://localhost:27017/mern_example';
mongoose.set('strictQuery', false);

const connectDb = async () => {
  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
};

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    age: Number,
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);

const insertUser = async (data) => {
  return User.create(data);
};

const fetchUsers = async () => {
  return User.find();
};

const updateUser = async (id, data) => {
  return User.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

const deleteUser = async (id) => {
  return User.findByIdAndDelete(id);
};

const main = async () => {
  await connectDb();

  const created = await insertUser({
    name: 'Alice',
    email: 'alice@example.com',
    age: 28,
  });
  console.log('Inserted:', created);

  const users = await fetchUsers();
  console.log('Fetched:', users);

  const updated = await updateUser(created._id, { age: 29 });
  console.log('Updated:', updated);

  const deleted = await deleteUser(updated._id);
  console.log('Deleted:', deleted);

  await mongoose.disconnect();
};

main().catch((error) => {
  console.error(error);
  mongoose.disconnect();
});
