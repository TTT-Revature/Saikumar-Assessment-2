-- Task 1

Create database crop_yield_db;
use crop_yield_db;

-- table 1: districts
create table districts (district_id int primary key,name varchar(50),
region varchar(20));

-- table 2: crops
create table crops (crop_id int primary key,name varchar (50),
season varchar(20) );
-- table 3: harvests
create table harvests (harvest_id int primary key,district_id int ,crop_id int,
year int, area_ha decimal(10, 2),production_t decimal(12, 2),
constraint fk_harvest_district foreign key (district_id) references districts (district_id),
constraint fk_harvest_crop foreign key (crop_id) references crops (crop_id),
constraint uq_district_crop_year unique (district_id, crop_id, year),
constraint chk_area_positive check (area_ha > 0),
constraint chk_production_not_negative check (production_t >= 0));

-- insert data: districts
insert into districts (district_id, name, region) values(1, 'Thanjavur',  'DELTA'),
(2, 'Tiruvarur',  'DELTA'),(3, 'Coimbatore', 'WEST'),(4, 'Erode',      'WEST'),
(5, 'Madurai',    'SOUTH');

-- insert data: crops
insert into crops (crop_id, name, season) values(1, 'Paddy',     'KHARIF'),
(2, 'Sugarcane', 'ANNUAL'),(3, 'Banana',    'ANNUAL'),(4, 'Groundnut', 'RABI');

-- insert data: harvests
insert into harvests (harvest_id, district_id, crop_id, year, area_ha, production_t) values
(1,  1, 1, 2024, 52000, 218400),(2,  1, 1, 2025, 54500, 239800),
(3,  2, 1, 2024, 48000, 192000),(4,  2, 1, 2025, 47000, 178600),
(5,  3, 3, 2024,  6200, 186000),(6,  3, 3, 2025,  6500, 201500),
(7,  4, 2, 2024, 12500, 1062500),(8,  4, 2, 2025, 13100, 1139700),
(9,  5, 1, 2024, 21000,   79800),(10, 5, 1, 2025, 22800,     NULL),
(11, 4, 4, 2025,  8800,   15840);