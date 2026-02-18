import express from "express";
import employees from "./db/employees.js";

const app = express();


app.get("/", (request, response) => {
  response.send("Hello employees!");
});


app.get("/employees", (request, response) => {
  response.json(employees);
});


app.get("/employees/random", (request, response) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  response.json(employees[randomIndex]);
});


app.get("/employees/:id", (request, response) => {
  const id = Number(request.params.id);

  const employee = employees.find((emp) => emp.id === id);

  if (!employee) {
    response.status(404).send("Employee not found");
    return;
  }

  response.json(employee);
});


export default app;