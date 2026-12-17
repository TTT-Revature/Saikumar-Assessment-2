Use crop_yield_db;

-- Task 2 
select d.name as district_name,c.name as crop_name,h.year,
case when h.production_t is null then'not reported'
else cast(round(h.production_t / h.area_ha, 2)as char) end as yield_t_per_ha
from harvests h
join districts d on d.district_id = h.district_id
join crops c on c.crop_id = h.crop_id
order by d.name, c.name, h.year;

-- Task 3 
with yield_per_row as (select h.district_id,h.crop_id,h.year,
case when h.production_t is null then null
else round(h.production_t / h.area_ha, 2)
end as yield_t_per_ha from harvests h),
yield_with_previous_year as (select y.district_id,y.crop_id,y.year,y.yield_t_per_ha,
lag(y.yield_t_per_ha) over (partition by y.district_id, y.crop_id
order by y.year) 
as previous_year_yield
from yield_per_row y);

-- TASK 4

-- TASK 5
