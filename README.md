# Retrace

I wanted to see what happens if you stop writing the story and just build the world properly.

So that is basically Retrace.

Five ordinary people wake up somewhere that is very much not Earth. They remember their old lives, they remember the flight, and they remember being normal people with normal jobs.

They know absolutely fuck all about where they are now.

No map. No local plants. No safe-water list. No survival wiki magically installed in their heads.

The AI decides what each person wants to try.

The simulation decides what actually happens.

That distinction is the whole project.

## The rule that matters

```text
AI chooses intent
        ↓
world resolves reality
        ↓
objective outcome
        ↓
perception, memory, belief
```

If Daniel says a mushroom is safe, cool.

The mushroom does not care.

## What is already in here

- 5 persistent autonomous survivors
- Individual memories, beliefs, personalities, and relationships
- Objective world truth separated from subjective knowledge
- Hunger, thirst, fatigue, injuries, illness, hygiene, aging, and death
- Pregnancy, birth, infants, children, adolescence, and adulthood
- Caregiving, attachment, kinship, and generational continuity
- Children learning by watching, helping, being taught, and actually doing things
- Seasonal ecology and a 96-day local year
- Resource depletion and recovery
- Wildlife pressure
- Food spoilage, cooking, smoking, drying, and storage
- Water contamination, carrying, boiling, and consumption
- Gastrointestinal illness, respiratory spread, and wound infection
- Remains, burial, clothing condition, structure decay
- Trust, promises, requests, conflict, apologies, gossip, lying
- Subjective ownership and permission
- Emergent influence instead of hardcoded leaders
- Camps and settlements inferred from actual behavior
- Material-specific crafting
- Tool wear, repair, maintenance, and performance
- Experimentation, failed attempts, design lineage, teaching, copying, reverse engineering
- Technology that can improve, diverge, disappear, or come back
- WORLD diagnostics for objective observer truth
- Per-agent views that only show what that person actually knows
- Run exports, yearly snapshots, causal event links, cognition logs, anomaly checks

## Things I refuse to fake

There is no `if population > 20: createGovernment()`.

There is no tech tree.

There is no global ownership table telling everyone who owns the axe.

There is no "religion unlocked".

There is no reason a child should know a place name unless somebody taught them.

There is no reason a person in another settlement should know someone gave birth unless the news actually gets there.

Basically, if something is supposed to be social, cultural, historical, or technological, I want it to exist because people did the work to make it exist.

Not because I spawned the concept into the database.

## The founders

The first five are:

- Natasha Volkova
- Daniel Reyes
- Elena Sokolova
- Mikhail Antonov
- Sofia Marin

They all came from the same Istanbul to Tokyo flight.

They were not a friend group.

Some had tiny airport or flight interactions. Some recognized each other. Some barely did.

Then the flight went bad.

What exactly happened during the crash is not objective simulation canon. They each remember fragments, and some of those fragments contradict each other.

The world starts when they wake up.

No wreckage. No luggage. No explanation.

Good luck, idiots.

## Time

Retrace runs on a local biological calendar:

```text
1 sim hour = 1 real minute
1 sim day = 24 real minutes
1 local year = 96 sim days
4 seasons = 24 days each
1 local year = 38h 24m real time
```

The engine knows that.

They do not.

If they want weeks, months, year names, holidays, calendars, or some cursed little stone clock system, they have to invent it themselves.

## Cardinal

Retrace is the successor to Cardinal.

Cardinal was the first proper attempt at this idea. Big procedural world, autonomous agents, ecology, memory, survival, all that good shit.

One of the early runs nearly starved everybody immediately.

Which was useful.

Cardinal proved the idea was worth chasing, but also made it painfully obvious where the first architecture cheated, blurred knowledge boundaries, or just was not strict enough.

So I rebuilt the experiment.

Cardinal asked:

> Can autonomous agents survive in a simulated world?

Retrace asks:

> If the world never bends reality for them, what kind of history do they make anyway?

## Stack

- Next.js
- TypeScript
- Cloudflare Workers
- Durable Objects
- SQLite
- OpenRouter
- Hermes 4 70B
- Tailwind
- shadcn/ui

## What is next

Before the next big feature phase, I am cleaning up the resolver and runtime so future-me does not have to maintain a thousand-line function written by a sleep-deprived goblin.

After that comes externalized knowledge.

Markings. Maps. Records. Symbols. Literacy.

The point where information can survive after the person who knew it is dead.

That is where this starts getting really interesting.
