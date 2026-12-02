## Project description
This project is a web application for handling IT support problems.
It is intended for companies/organizations that need a simple way to manage and keep track of IT problems.

## Techniques/libraries
In this project I have used:
NextJs,
TypeScript,
React,
PostgreSQL,
shadcn/ui,
Drizzle ORM,
Drizzle Kit,
Tailwind CSS,
Node.js, 
Docker Desktop

## Functions
In this application you can:
View the home page with all registered users.
Create new support tickets.
Choose which user a ticket is assigned to.
Choose a category for a ticket.
View all support tickets.
View detailed information about a ticket.
Change the status of a ticket (Open, In Progress or Resolved).
Add comments to a ticket.
View existing comments.

## Installation
To install the projects dependencies do:
clone https://github.com/yogainstructorpauls/introduktion ,
cd introduktion,
npm ci,

## Database
This project uses postgreSQL and docker compose.
To start and ready postgresQL:
create a .env file,
open .env and paste this code (change username and password to what you have on the server):
DATABASE_URL=postgresql://USERNAME:PASSWORD@localhost:5432/support_db ,
Open docker and start running the app,
then do: docker compose up -d,
when postgreSQL is running do: npx drizzle-kit migrate

## Start
To start the server do:
npm run build,
npm run start
open your browser and go to http://localhost:3000
(npm run dev if you want to run it in development mode)