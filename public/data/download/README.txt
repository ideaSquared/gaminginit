gaminginit WARDOGS server data
30 September to 18 November 2026
https://gaminginit.com

What was recorded on the gaminginit WARDOGS game server, from the first day of records to the last.
The server held 100 players. Dates and times are UTC. Weeks start on a Monday. A blank means it was not recorded.

There are no names, Steam IDs or Discord IDs in any file.


BEFORE YOU START

- Records began on 30 September, so the 828 players on that day may have played before. The daily, weekly, monthly and
  cohorts files do not count them as new. players.csv does include them, in the week of 28 September.
- The server was not in use every day: some days have few players or none, and no matches. Somebody who did not come back
  may not have had the chance to. That is truest of the last weeks.
- Details are blank on days with fewer than 10 players.
- Stays and seeding were not recorded until 5 October, and only for part of that day.
- "Seeding" is when a few players wait on an empty server to help it fill up.


players.csv: one row for each player
  first_week     the week they were first seen
  days_played    different days they were on the server, in bands
  hours_played   total hours on the server, in bands
  came_back      yes if they were on the server on more than one day
At least 10 players share every row, so nobody stands out. Where fewer did, a detail is "any" instead.
6 of the 14,070 players are left out, because too few others were like them.

daily.csv: one row for each day
  unique_players, new_players, returning_players
  player_minutes                          minutes played by everybody, added up
  matches, peak_players
  stays                                   visits to the server, from joining to leaving
  average_stay_minutes, median_stay_minutes
  short_stays_new, stays_new              visits under 10 minutes, and all visits, by new players
  short_stays_other, stays_other          the same for everybody else
  leaves_early, leaves_mid, leaves_late   left in the first, second or last third of a match
  leaves_end                              left in a match's last 3 minutes, or up to 10 minutes after
  leaves_between                          left between matches
  leaves_finale                           left during or after the last match of the night (also counted above)
  seeded_matches, seeding_minutes
  seeders, seeders_at_go_live             players who seeded, and those still there when it filled up

matches.csv: one row for each match
  started_at, day, map, live_at, ended_at, duration_minutes
  seeding_minutes, peak_players
  top_score, second_score                 the best two teams' scores
  last_of_night                           1 if no other match started within 2 hours
  players_at_start, left_early            on the server when it went live, and how many of them left before the end
  seeders, seeders_at_go_live

weekly.csv and monthly.csv: one row for each week or month
  unique_players, new_players
  regulars          players on 3 or more days in the week, or 14 or more in the month
  player_minutes, matches
  stickiness        the average day's players as a share of the week's or month's players (0.2 is 20%)

cohorts.csv: one row for each week's new players
  new_players
  returned_1d, returned_7d, returned_30d  how many came back within 1, 7 and 30 days
The week of 2 November is left out, because it had fewer than 10 new players.
