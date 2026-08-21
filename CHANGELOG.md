# Changelog

The public changelog is grouped by era so normal people do not have to scroll through twenty tiny version headings just to figure out what changed.

## 0.5.x

Technology stopped being abstract, the simulation got a proper black box recorder, and the engine itself finally got cleaned up enough that adding more systems should not be a maintenance crime.

### 0.5.3 · Resolver and runtime cleanup

The giant action resolver was finally split into real movement, material, technology, social, and fallback handlers. Provider retries are safer, migration failures stop pretending they did not happen, and unknown model cost is tracked honestly instead of being replaced with a made-up number.

**Why it matters:** future systems can now be added without routing everything through one thousand lines of branching chaos.

### 0.5.2 · Auditability and run export

Added proper run exports, yearly snapshots, causal event links, cognition history, belief history, social history, ecology history, technology lineage, and anomaly checks.

**Why it matters:** if somebody makes a catastrophic decision forty years into a run, I can actually reconstruct how they got there instead of digging through raw database tables like an archaeologist.

### 0.5.1 · Material causality

Crafted tools now use the exact material somebody actually gathered. Local stone, wood, and binding sources can produce genuinely different physical results.

**Why it matters:** the world finally keeps track of what an object is really made from all the way through crafting, use, copying, and technological descent.

### 0.5.0 · Technology lineage

Added material properties, tool wear, maintenance, experimentation, failed attempts, design lineage, teaching, imperfect copying, reverse engineering, technology loss, and rediscovery.

**Why it matters:** there is no tech tree. A technology only survives if people keep the knowledge alive.

## 0.4.x

This era was mostly about making social life local, subjective, and capable of being wrong without the database quietly correcting everyone.

### 0.4.3 · Social boundary cleanup

Remote promise outcomes no longer change trust for people who never heard about them. Borrowing, returns, influence, apologies, and childhood norm learning now depend on actual observation and transmission.

### 0.4.2 · Subjective social meaning

People can disagree about possession, promises, missing objects, and social expectations without the simulation forcing one shared interpretation into everybody's head.

### 0.4.1 · Social causality cleanup

Promises, permission, possession, and influence became structured enough to track without turning into hardcoded laws.

### 0.4.0 · Settlement and social emergence

Added habitation, promises, requests, shared plans, routines, influence, conflict, deception, hearsay, and social memory.

**Why it matters:** camps, norms, leadership, and ownership can start appearing from repeated behavior instead of being spawned by a game system.

## 0.3.x

This is where the environment stopped being background scenery and started producing consequences that could follow people for days.

### 0.3.2 · Canonical founders

Natasha, Daniel, Elena, Mikhail, and Sofia got proper identities, Earth memories, practiced skills, and pre-world history.

### 0.3.1 · Environmental causality

Carried water keeps the contamination of the actual batch. Wildlife tracks prey population. Wounds can become infected. Repairs consume real material.

### 0.3.0 · Ecology, spoilage, sanitation, and disease

Added resource pressure, food spoilage, preservation, waste, contaminated water, hygiene, illness, infection, remains, burial, and seasonal recovery.

**Why it matters:** bad survival decisions can now take a while to come back and ruin somebody's week.

## 0.2.x

Retrace became capable of outliving the founders.

### 0.2.3 · Local calendar

The world now uses a 96-day biological year with four 24-day seasons. Aging, pregnancy, childhood, and recovery all run on the same local clock.

### 0.2.2 · Generational integrity

Children do not inherit place names, technology, beliefs, memories, or distant events. They have to actually learn them.

### 0.2.1 · Childhood and caregiving

Added infant needs, attachment, caregiving, age-specific cognition, postpartum recovery, birth complications, naming, and orphaning.

### 0.2.0 · Generations

Added aging, fertility, pregnancy, birth, childhood, family relationships, teaching, practice, and generational knowledge transfer.

**Why it matters:** history can continue after every original founder is dead.

## 0.1.x

The first proper Retrace world came online.

### 0.1.0 · Foundations

Added persistent world state, autonomous cognition, memory, beliefs, resources, weather, injuries, death, routes, building, crafting, conversations, stockpiles, fire, and the event scheduler.

This is where the core rule became permanent:

```text
AI chooses intent.
The world resolves reality.
```

## Before Retrace

Cardinal was the original experiment. It already had autonomous agents, ecology, memory, survival, and a large procedural world, but it was not strict enough about causality, subjective knowledge, or long-term history.

Retrace is the rebuild that came out of those lessons.
