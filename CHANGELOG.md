# Changelog

This is the short version.

Not every database column. Not every cleanup pass. Just the parts that actually changed what Retrace can do.

If I ever need the painful technical details, Git exists for a reason.

## 0.5.x · Technology and engine cleanup

### 0.5.3 · The engine room stopped being a crime scene

The giant resolver was finally split into real movement, material, technology, social, and fallback handlers.

Also fixed provider retry behavior, migration errors, and fake cost estimates.

**Why it matters:** future features can now be added without touching one thousand lines of branching chaos every time.

### 0.5.2 · Black box recorder

Added readable run exports, yearly snapshots, causal event links, cognition logs, belief history, social history, ecology history, technology history, and anomaly checks.

**Why it matters:** when somebody makes a terrible decision in Year 38, I can actually figure out why.

### 0.5.1 · Materials stopped lying

Crafted tools now use the exact material somebody actually gathered.

Different local stones, woods, and bindings can produce genuinely different results.

**Why it matters:** the physical world finally keeps material provenance all the way through technology.

### 0.5.0 · Technology became real

Added material properties, tools, durability, repair, experimentation, failed attempts, teaching, copying, reverse engineering, and design lineage.

Technology can now improve, split into different local versions, disappear, or be rediscovered.

**Why it matters:** there is no tech tree. Knowledge survives only if people keep it alive.

## 0.4.x · Social life

### 0.4.3 · No more psychic social updates

Remote promise outcomes, possession disputes, influence, apologies, and child norm learning now stay properly local.

**Why it matters:** people only react to things they actually know happened.

### 0.4.2 · Social reality became subjective

People can disagree about who owns something, what a promise meant, or what happened to a missing object.

**Why it matters:** objective truth and social belief are not the same thing.

### 0.4.1 · Promises and permission stopped being vibes

Promises, permission, and possession became structured enough to track without turning into hardcoded law.

### 0.4.0 · Settlements and social emergence

Added habitation, promises, requests, shared plans, routines, influence, conflict, deception, hearsay, and social memory.

**Why it matters:** camps, leaders, norms, and ownership can emerge without the engine declaring them into existence.

## 0.3.x · The world started fighting back

### 0.3.2 · The five founders became canon

Natasha, Daniel, Elena, Mikhail, and Sofia got proper identities, Earth memories, skills, and pre-world history.

They remember Earth.

They do not know the new world.

### 0.3.1 · Environmental causality cleanup

Water keeps the contamination of the actual batch. Wildlife tracks real prey. Wounds can infect. Repairs cost material.

A surprising number of things stopped cheating.

### 0.3.0 · Ecology, disease, and sanitation

Added spoilage, preservation, waste, contaminated water, hygiene, disease, infection, remains, burial, resource pressure, and seasonal recovery.

**Why it matters:** survival mistakes now have consequences that can take days to show up.

## 0.2.x · Generations

### 0.2.3 · Local biological time

Retrace now uses a 96-day local year with four 24-day seasons.

Pregnancy, aging, childhood, and recovery all run on that clock.

### 0.2.2 · Knowledge stopped teleporting through families

Children do not inherit place names, technologies, beliefs, or memories.

They have to learn them.

### 0.2.1 · Childhood stopped being `spawnAgent()`

Added infant needs, caregiving, attachment, age-specific cognition, postpartum recovery, birth complications, and orphaning.

### 0.2.0 · Generations became possible

Added aging, fertility, pregnancy, birth, childhood, family relationships, teaching, practice, and generational knowledge transfer.

**Why it matters:** the simulation can keep going after the original five are dead.

## 0.1.x · The world exists

### 0.1.0 · Foundations

Added the persistent world, autonomous cognition, memories, beliefs, resources, weather, injuries, death, routes, building, crafting, conversations, stockpiles, fire, and the event scheduler.

This is also where the main rule became permanent:

```text
AI chooses intent.
The world resolves reality.
```

## Before Retrace · Cardinal

Cardinal was the first version of the experiment.

It had autonomous agents, memory, ecology, survival, and a big procedural world.

It also had enough rough edges to convince me to rebuild the whole idea properly.

Retrace is that successor.
