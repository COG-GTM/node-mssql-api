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

- Node.js 22 or later and npm
- A SQL Server instance (SQL Server Express works) that accepts SQL authentication over TCP/IP, or Docker to run one locally (SQL Server Express disables TCP/IP by default; enable it in SQL Server Configuration Manager)
- SQL Server Management Studio, Azure Data Studio or `sqlcmd` to run the schema script
- Optional: the VS Code [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) extension for the requests in `definitions/`

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Optional, to run SQL Server locally in Docker: create a file outside the repository, for example `~/.mssql.env`, readable only by you (`chmod 600 ~/.mssql.env`), that contains:

   ```text
   ACCEPT_EULA=Y
   MSSQL_SA_PASSWORD=<strong-admin-password>
   ```

   Then start the container. Passing the password with `--env-file` keeps it out of the command line and shell history, and the port is bound to `127.0.0.1` only:

   ```bash
   docker run -d --name mssql --env-file ~/.mssql.env -p 127.0.0.1:1433:1433 mcr.microsoft.com/mssql/server:2022-latest
   ```

3. Create the `foo_db` database, then run `scripts/foo_db.sql` in it (creates the `Employee` table, seed rows, the `EmployeeType` table type and the stored procedures). Do this with an admin login, connected to the server the way you normally do (SSMS, Azure Data Studio, or `sqlcmd` with your server's trusted certificate). For the Docker container, run `sqlcmd` inside the container so it reads the password from the container's environment instead of the command line; `-C` (trust the self-signed certificate) is used only for this connection to the container's own `localhost`, so do not copy it to a remote server. Wait until `docker logs mssql` shows `SQL Server is now ready for client connections` before running it, or the login times out:

   ```bash
   docker cp scripts/foo_db.sql mssql:/tmp/foo_db.sql
   docker exec mssql bash -c 'export SQLCMDPASSWORD="$MSSQL_SA_PASSWORD"; /opt/mssql-tools18/bin/sqlcmd -C -b -S localhost -U sa -Q "CREATE DATABASE foo_db" && /opt/mssql-tools18/bin/sqlcmd -C -b -S localhost -U sa -d foo_db -i /tmp/foo_db.sql'
   ```

4. Create a separate login for the API. It only needs to read, write and run the stored procedures in `foo_db`; do not run the API as `sa` or the login you used to create the database. Run these statements as the admin login; `sqlcmd` replaces `$(API_PWD)` with the `API_PWD` environment variable, so the password is not typed into the statement or echoed. `sqlcmd` inserts the value as raw text, so choose a password without an apostrophe (`'`). For the Docker container:

   ```bash
   IFS= read -rsp 'API password: ' API_PWD && export API_PWD
   docker exec -i -e API_PWD mssql bash -c 'SQLCMDPASSWORD="$MSSQL_SA_PASSWORD" /opt/mssql-tools18/bin/sqlcmd -C -b -S localhost -U sa' <<'SQL'
   CREATE LOGIN foo_api WITH PASSWORD = '$(API_PWD)';
   GO
   USE foo_db;
   CREATE USER foo_api FOR LOGIN foo_api;
   ALTER ROLE db_datareader ADD MEMBER foo_api;
   ALTER ROLE db_datawriter ADD MEMBER foo_api;
   GRANT EXECUTE TO foo_api;
   GO
   SQL
   unset API_PWD
   ```

   On another server, run the same statements with `sqlcmd` (with `API_PWD` exported), or in SSMS with SQLCMD mode on (Query > SQLCMD Mode) after replacing `$(API_PWD)` with the password.

5. Set the connection details as environment variables in the shell that starts the API. Variables already set in the shell take precedence over the tracked `.env` file, so keep real passwords out of `.env`. `read -rs` prompts for the password without echoing it or saving it in shell history:

   ```bash
   # SQL_SERVER: localhost for the Docker container, otherwise your server's host, or 'host\instance' in single quotes (needs the SQL Server Browser service)
   export SQL_SERVER=localhost SQL_DATABASE=foo_db SQL_UID=foo_api
   IFS= read -rsp 'SQL password: ' SQL_PWD && export SQL_PWD
   ```

   | Variable | Meaning |
   | --- | --- |
   | `PORT` | HTTP port of the API (`3000` in `.env`) |
   | `NODE_ENV` | Shown in the startup log |
   | `SQL_SERVER` | SQL Server host, or `host\instance` for a named instance |
   | `SQL_DATABASE` | Database name (`foo_db`) |
   | `SQL_UID` / `SQL_PWD` | The API's SQL login and password |

   The connection pools in `api/employees.js` and `data-access.js` set `encrypt: false`, so the API does not request TLS. The driver refuses to connect to a server that forces encryption, so use a remote server only over a trusted network.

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
- `/api/users` reads a `User` table, which `scripts/foo_db.sql` does not create, so it returns 500

The routes have no authentication and the server listens on all network interfaces, so run it only on a trusted machine or network.

## Test

There are no automated tests (`npm test` is a placeholder that exits with an error). To check the API by hand, start the server and send the requests in `definitions/employees.rest` and `definitions/employees-variant.rest` with the REST Client extension, or use curl:

```bash
curl -fsS http://localhost:3000/api/employees
curl -fsS http://localhost:3000/api/employees/status
```

`-f` makes curl exit non-zero when the API returns an error such as HTTP 500. The commands above and the requests in `definitions/` use port 3000; change it if you set a different `PORT`.

The `PUT` and `DELETE` requests in `definitions/` use fixed IDs: change the ID in the URL (and the matching `Id` in the `PUT` body) to an `Id` you added with a `POST` request, so the seeded rows stay in place; other IDs return 404 or 400.
