CREATE DATABASE sistema_escolar;
USE sistema_escolar;

CREATE TABLE alumnos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  curp VARCHAR(18) NOT NULL,
  control VARCHAR(10) NOT NULL
);
