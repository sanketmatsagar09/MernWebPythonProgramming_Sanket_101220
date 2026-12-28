CREATE DATABASE python_web_db;
USE python_web_db;
CREATE TABLE users(
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  role VARCHAR(50) NOT NULL
);
INSERT INTO users(name, email, role) VALUES
('Amit Sharma', 'amit@example.com', 'ADMIN'),
('Rahul Patil', 'rahul@example.com', 'STAFF'),
('Sneha Joshi', 'sneha@example.com', 'STUDENT'),
('Priya Desai', 'priya@example.com', 'STAFF'),
('Rohan Pawar', 'rohan@example.com', 'STUDENT'),
('Neha Shinde', 'neha@example.com', 'STUDENT'),
('Akash Jadhav', 'akash@example.com', 'STAFF'),
('Pooja More', 'pooja@example.com', 'STUDENT'),
('Kiran Sawant', 'kiran@example.com', 'ADMIN'),
('Aniket Kulkarni', 'aniket@example.com', 'STUDENT');
SELECT * FROM users;
