# PRISMA

Read the [documentation](https://www.prisma.io/docs/orm/overview/introduction/what-is-prisma)!!!!!

## 1 - Update the schema

When you want to update the database or datamodel, you first need to update the [schema](https://www.prisma.io/docs/orm/prisma-schema/data-model/models).

## 2 - Migrate

Via`npx prisma migrate dev --name init` you will create a [migration](https://www.prisma.io/docs/orm/prisma-migrate/getting-started). You can now safely execute the migration, so the database will be updated using the prisma schema.

## 3 - Generate (or regenerate) the prisma client

The [Prisma client](https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/generating-prisma-client) is the database representative in your code. You can use this client to interact with the database.

## 4 - Seed

After all is done you can [seed](https://www.prisma.io/docs/orm/prisma-migrate/workflows/seeding) your database. You should be aware that the order of seedings is important when working with more than one table. Take a look at the foreign key contraints before seeding the tables.

## Prisma studio

Prisma comes with a database inspector like phpmyadmin that is called [Prisma studio](https://www.prisma.io/docs/orm/tools/prisma-studio). It really helps to determine whether or not the updates really where implemented.

## SQLite

We are using SQLite because you don't need to setup a seperate container or something like that. It is a relational database but it comes with its boundaries and challenges. Within a learning situation or for small projects this is fine. However for larger applications please change to more robust alternatives.