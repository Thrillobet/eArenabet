-- update 24: odds za mechi moja moja (inazuia timeout). Run mara moja.
drop function if exists virtual_live_odds();
create or replace function virtual_live_odds(p_id bigint) returns table(match_id bigint, market text, outcome text, price numeric)
language sql stable security definer set search_path=public as $$
 with m as (
  select mt.id, coalesce(mt.hg,0) hg, coalesce(mt.ag,0) ag, v.lh::float lh, v.la::float la,
    greatest(90-coalesce(mt.elapsed::int, case when mt.live_status='HT' then 45 else 0 end),1)/90.0::float f
  from matches mt join vstate v on v.match_id=mt.id
  where mt.id=p_id and mt.sport='Virtual' and mt.status='open' and mt.live_status in ('1H','HT','2H')),
 g as (select m.id, m.hg+i h, m.ag+j a,
    exp(-m.lh*m.f)*power(m.lh*m.f,i)/factorial(i)*exp(-m.la*m.f)*power(m.la*m.f,j)/factorial(j) p
  from m, generate_series(0,6) i, generate_series(0,6) j),
 l(mk,list) as (values ('Match Winner','Home,Draw,Away'),('Double Chance','Home/Draw,Home/Away,Draw/Away'),
  ('Goals Over/Under','Over 0.5,Under 0.5,Over 1.5,Under 1.5,Over 2.5,Under 2.5,Over 3.5,Under 3.5,Over 4.5,Under 4.5'),
  ('Both Teams Score','Yes,No'),('Correct Score','0-0,1-0,0-1,1-1,2-0,0-2,2-1,1-2,2-2,3-0,0-3'))
 select g.id, l.mk, o, greatest(round((0.92/sum(g.p))::numeric,2),1.01)
 from l cross join lateral unnest(string_to_array(l.list,',')) o join g on sel_wins(l.mk,o,g.h,g.a)
 group by g.id,l.mk,o having sum(g.p) between 0.004 and 0.97
$$;
grant execute on function virtual_live_odds(p_id bigint) to anon, authenticated;
