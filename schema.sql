-- Run "source schema.sql" inside terminal after opening mysql - "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p
SHOW DATABASES;

USE nodesql_app;

show tables;

/*create table user(
    id varchar(50) primary key,
    username varchar(50) unique,
    email varchar(50) unique not null,
    password VARCHAR(50) NOT NULL
);
*/
select * from user;

