// db.js
const mongoose = require("mongoose");

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/hostelDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Define Schema & Model
const studentSchema = new mongoose.Schema({
  name: String,
  room: String,
  feesPaid: Boolean,
});

const Student = mongoose.model("Student", studentSchema);

// Insert
async function insertStudent() {
  const student = new Student({ name: "Sindhu", room: "A101", feesPaid: true });
  await student.save();
  console.log("Inserted:", student);
}

// Fetch
async function fetchStudents() {
  const students = await Student.find();
  console.log("Fetched:", students);
}

// Update
async function updateStudent() {
  const updated = await Student.findOneAndUpdate(
    { name: "Sindhu" },
    { feesPaid: false },
    { new: true }
  );
  console.log("Updated:", updated);
}

// Delete
async function deleteStudent() {
  const deleted = await Student.findOneAndDelete({ name: "Sindhu" });
  console.log("Deleted:", deleted);
}

// Run all
async function run() {
  await insertStudent();
  await fetchStudents();
  await updateStudent();
  await fetchStudents();
  await deleteStudent();
  await fetchStudents();
  mongoose.connection.close();
}

run();
