# Teaming up with NodeJS and SQL Server

Making a smooth connection between NodeJS and MSSQL, and perform the decade old tradition (CRUD).

Check out the CodeOmelet blog post for this project.

Link: http://codeomelet.com/posts/teaming-up-with-nodejs-and-sql-server

# Calling Stored Procedure with NodeJS and MSSQL

Highlighting most of the common scenarios we deal with while calling stored procs with NodeJS and MSSQL.

Check out the CodeOmelet blog post for this project.

Link: http://codeomelet.com/posts/calling-stored-procedure-with-nodejs-and-mssql

# Getting started

## Prerequisites

- Node.js and npm (tested with Node.js 20)
- A SQL Server instance you can reach with SQL authentication (SQL Server Express, or the `mcr.microsoft.com/mssql/server` Docker image)
- `sqlcmd`, SQL Server Management Studio or Azure Data Studio to run the schema script
- Optional: the VS Code [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) extension for the requests in `definitions/`

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Optional, to run SQL Server locally in Docker:

   ```bash
   docker run -d --name mssql -e ACCEPT_EULA=Y -e 'MSSQL_SA_PASSWORD=<your-password>' -p 127.0.0.1:1433:1433 mcr.microsoft.com/mssql/server:2022-latest
   ```

3. Create the `foo_db` database, then run `scripts/foo_db.sql` in it (creates the `Employee` table, seed rows, the `EmployeeType` table type and the stored procedures). Use the same server and login as `SQL_SERVER` and `SQL_UID`/`SQL_PWD` (the login needs permission to create a database). For the Docker container that is server `localhost`, login `sa` and the `MSSQL_SA_PASSWORD` you chose; for a named instance use `host\instance`. `-C` trusts the server certificate, which the container's self-signed certificate needs; leave it out for a remote server with a trusted certificate:

   ```bash
   sqlcmd -C -S '<SQL_SERVER>' -U '<SQL_UID>' -P '<SQL_PWD>' -Q "CREATE DATABASE foo_db"
   sqlcmd -C -S '<SQL_SERVER>' -U '<SQL_UID>' -P '<SQL_PWD>' -d foo_db -i scripts/foo_db.sql
   ```

4. Set your connection details, either by editing `.env` or by exporting the variables in your shell (shell variables take precedence over `.env`). Do not commit a real password to `.env`:

   | Variable | Meaning |
   | --- | --- |
   | `PORT` | HTTP port of the API (default `3000`) |
   | `NODE_ENV` | Shown in the startup log |
   | `SQL_SERVER` | SQL Server host or `host\instance` |
   | `SQL_DATABASE` | Database name (`foo_db`) |
   | `SQL_UID` / `SQL_PWD` | SQL login and password |

## Build

There is no build step; the app runs straight from source.

## Run

```bash
npm start
```

This starts `index.js` with nodemon (restarts on file changes). Use `node index.js` to run without nodemon. The API serves:

- `GET /` welcome page
- `/api/employees` employee CRUD and stored procedure calls written with `mssql` directly (`api/employees.js`)
- `/api/employees-variant` the same endpoints through the shared `data-access.js` helper (`api/employees-variant.js`)
- `/api/users` reads a `User` table, which `scripts/foo_db.sql` does not create

## Test

There are no automated tests (`npm test` is a placeholder that exits with an error). To check the API by hand, start the server and send the requests in `definitions/employees.rest` and `definitions/employees-variant.rest` with the REST Client extension, or with curl (`definitions/users.rest` returns 500 because there is no `User` table). The `PUT` and `DELETE` requests there use fixed IDs: change the ID in the URL (and the `Id` in the `PUT` body, which must match) to an `Id` returned by `GET /api/employees`, or they return 404 or 400. For `DELETE`, use an `Id` you added with one of the `POST` requests, so the seeded rows the get-by-ID requests read stay in place. The requests and the commands below use port 3000; change it if you set a different `PORT`:

```bash
curl http://localhost:3000/api/employees
curl http://localhost:3000/api/employees/status
```
