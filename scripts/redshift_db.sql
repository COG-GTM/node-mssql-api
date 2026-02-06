-- Redshift Schema for Employee Table
-- Converted from SQL Server schema (scripts/foo_db.sql)

CREATE TABLE Employee (
    Id INT GENERATED ALWAYS AS IDENTITY NOT NULL,
    Code VARCHAR(50) NOT NULL,
    Name VARCHAR(50),
    Job VARCHAR(50),
    Salary INT,
    Department VARCHAR(50),
    PRIMARY KEY (Id)
);

-- Seed data
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7207', 'Bently Smith', 'Manager', 40000, 'Operations');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7210', 'Isla Morris', 'Director', 80000, 'Operations');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7202', 'Allen Green', 'Salesman', 15000, 'Sales');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7208', 'Xavier Campbell', 'Analyst', 50000, 'Research');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7209', 'Ethan Kumar', 'Analyst', 50000, 'Research');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7201', 'John Marshal', 'Clerk', 20000, 'Accounting');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7205', 'Ethan Almaas', 'Salesman', 15000, 'Sales');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7211', 'Natalie Robinson', 'Salesman', 15000, 'Sales');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7212', 'Earl Rose', 'Salesman', 15000, 'Sales');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7206', 'Ilija Seifert', 'Clerk', 20000, 'Accounting');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7204', 'Annette Burke', 'Clerk', 20000, 'Accounting');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7203', 'Fernando Gordon', 'Salesman', 15000, 'Sales');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7213', 'Catherine Foster', 'Salesman', 15000, 'Sales');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7207', 'Josh', 'Manager', 40000, 'Operations');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7207', 'Paul', 'Manager', 40000, 'Operations');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7207', 'Jim Wong', 'Manager', 40000, 'Operations');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7207', 'Harry Potter', 'Manager', 30000, 'Operations');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7207', 'Tony Stark', 'Manager', 20000, 'Operations');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7207', 'Steve Rogers', 'Manager', 20000, 'Operations');
INSERT INTO Employee (Code, Name, Job, Salary, Department) VALUES ('CT7547', 'Tom Holland', 'Manager', 20000, 'Operations');
