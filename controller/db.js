import fs from "fs";


function readData(file) {
  if (!fs.existsSync(file)) return [];
  const data = fs.readFileSync(file);
  return JSON.parse(data || "[]");
}


function writeData(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}


const usersFile = "./controller/users.json";
const coursesFile = "./controller/courses.json";


export const getUsers = () => readData(usersFile);
export const saveUsers = (data) => writeData(usersFile, data);

export const getCourses = () => readData(coursesFile);
export const saveCourses = (data) => writeData(coursesFile, data);
