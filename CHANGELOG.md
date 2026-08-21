# Changelog

Retrace is the successor to Cardinal.

Cardinal proved the experiment was worth doing. Retrace is the version where I stopped letting the architecture get away with bullshit.

The older releases below happened before I started the Git repo properly, so the history is reconstructed from project milestones. From `0.5.3` onward, Git gets to remember this shit for me.

Retrace is still pre-1.0. The version numbers track major eras of the simulation, not how many times I bullied Codex into fixing the same function.

---

## [0.5.3] - Resolver and Runtime Hardening

Cleaned the engine room before adding another floor.

This started because the main action resolver had turned into a roughly thousand-line short story. The first refactor tried to solve that with wrapper functions that all led straight back into the same basement. That did not count.

Now it actually does.

### Changed

- Split action resolution into real domain handlers:
  - `resolveMovement`
  - `resolveMaterialAction`
  - `resolveTechnologyAction`
  - `resolveSocialAction`
  - `resolveCoreAction`
- `resolveCoreAction` now only handles the small observe/rest/sleep fallback path.
- Extracted shared inventory and mass helpers.
- Preserved Phase 7C causal event wiring through the resolver split.
- Removed duplicated logic from the giant resolver path without intentionally changing simulation behavior.

### Runtime hardening

- Database migration failures are no longer silently swallowed.
- Expected duplicate-column cases are handled explicitly.
- Unexpected migration failures now surface instead of pretending everything is fine.
- Added bounded retries for transient model/provider failures.
- Failed cognition can be safely rescheduled.
- Provider failure does not partially apply the intended world action.
- Removed the arbitrary `$0.05` cost fallback.
- Unknown provider cost is tracked honestly instead of being made up.

### Tests

Added focused production-path coverage for:

- movement
- gathering
- consumption
- crafting
- social communication
- legitimate gathering failure

### Verification

- `npm test`: 32 passed
- `npm run typecheck`: passed
- `npm run build`: passed

At this point the runtime is finally clean enough to start adding new civilization systems again.

---

## [0.5.2] - Auditability and Run Export

Gave Retrace a black box recorder before the simulation got too complicated to understand.

Future-me should not need to become a SQLite homicide detective just to answer why Natasha stopped trusting somebody forty years ago.

### Added

- Stable run metadata
- Audit schema versioning
- Read-only run summary API
- Real ZIP run exports
- Observer-side export action
- Deterministic export ordering
- Machine-readable `manifest.json`
- Deterministic `summary.md`
- Objective timeline export
- Cognition audit history
- Conversation history
- Belief history
- Social history
- Technology lineage history
- Ecology history
- Population history
- Anomaly stream
- Per-agent observer profiles
- Compact yearly snapshots
- Normal and debug cognition logging
- Token and cost accounting
- Stable event IDs
- Explicit causal event links
- Cognition-to-result event links
- Secret exclusion regression coverage
- Read-only export mutation coverage

### Causal history

Known objective chains can now be followed using explicit IDs.

For example:

```text
cognition
-> action_started
-> contaminated consumption
-> illness exposure
-> symptom onset
```

and:

```text
material source
-> experiment
-> design
-> derived design
```

Other linked chains include:

- infection exposure -> illness progression
- conception -> birth
- promise creation -> fulfillment or recorded breach
- cognition -> resulting world events

The audit layer is observer-only. Agents do not get to read the universe's debug console.

### Verification

- 31 tests passing
- TypeScript typecheck passing
- Production build passing

---

## [0.5.1] - Material Causality

Fixed an important physical-causality bug in the first technology pass.

A tool gathered from Stone A could previously end up using the properties of some unrelated Stone B because the crafting path looked up a generic resource type.

Which is, scientifically speaking, bullshit.

### Changed

- Exact gathered `resource_id` now drives crafted material properties.
- Object and design components preserve source provenance.
- Local material variation is deterministic by source.
- Generic experiments no longer secretly select the objectively strongest hidden material.
- Binding integrity depends on the actual binding material.
- Manufacturing quality depends on familiarity and physical condition.
- Partial or observed knowledge produces less reliable reproductions.
- Derived designs can create real physical variation instead of just a new label.

### Result

Two similar-looking local materials can genuinely produce different tools, and those differences survive:

```text
gathering
-> crafting
-> use
-> copying
-> teaching
-> technological descent
```

### Verification

- 28 tests passing
- TypeScript typecheck passing
- Production build passing

---

## [0.5.0] - Materials, Tools, and Technology Lineage

Technology stopped being an abstract unlock and became something people can actually discover, make, teach, screw up, improve, forget, and rediscover.

### Added

- Material properties
- Local material variation
- Tool-specific physical performance
- Tool durability and wear
- Maintenance and repair
- Composite tools
- Design records
- Parent and derived design lineage
- Experimentation
- Failed experiments
- Artifact inspection
- Reverse engineering
- Teaching and observation
- Imperfect reproduction
- Maker familiarity
- Technology loss
- Technology rediscovery
- Remote technological divergence
- Observer technology diagnostics
- Agent-specific known-design views

### Rule

There is no tech tree.

A technology exists because somebody discovered a repeatable physical pattern and managed to keep that knowledge alive.

If everyone who knows how to make something dies before teaching it, the world can lose it.

Good.

### Verification

- 28 tests passing
- TypeScript typecheck passing
- Production build passing
- Live deployment verified

---

## [0.4.3] - Final Social Boundary Cleanup

Closed the remaining psychic-Wi-Fi holes in the first social system.

### Changed

- Remote promise outcomes no longer create automatic trust changes.
- Fulfillment and breach only affect people who actually learn what happened.
- Borrowing and returns build subjective possession evidence.
- Solo work no longer counts as social influence.
- Influence comes from observed participation and people actually following someone.
- Child norm learning is weaker and developmentally gated.
- Apologies do not refill trust like a health potion.

### Still deliberately absent

Retrace does not hardcode:

- leaders
- governments
- factions
- laws
- owners
- currency

If those things ever exist, people have to build them socially.

### Verification

- 27 tests passing
- TypeScript typecheck passing
- Production build passing
- Live deployment verified

---

## [0.4.2] - Subjective Social Meaning

Made the difference between physical truth and social interpretation much stricter.

### Added or changed

- Subjective possession expectations
- Norm beliefs around objects and access
- Missing-object discovery without magically identifying the thief
- Real gifting with physical transfer
- Object history and possession evidence
- Objective promise state separated from subjective awareness
- Localized social consequences
- Stronger observer-specific evidence boundaries

A person can now be wrong about who owns something without the database correcting them telepathically.

---

## [0.4.1] - Social Causality Cleanup

Removed several shortcuts from the first social pass.

### Changed

- Promises became structured commitments.
- Permission became scoped to actual actions and objects.
- Promise outcomes became objectively trackable.
- Social knowledge became perception-dependent.
- Influence became evidence-based.
- Possession expectations became subjective instead of globally authoritative.

---

## [0.4.0] - Settlement and Social Emergence

Added the substrate for people to become a community without spawning a civilization menu.

### Added

- Habitation inference
- Abandonment inference
- Persistent object history
- Possession expectations
- Permission
- Promises
- Requests
- Shared plans
- Routines
- Influence evidence
- Conflict
- Aggression
- Apologies
- Deception
- Hearsay
- Social diagnostics
- Remote-information boundary tests

### Rule

Settlements, leadership, ownership, and norms are inferred from repeated behavior.

There is no:

```text
if population > 20:
    createGovernment()
```

and there never will be.

---

## [0.3.2] - Founders and Pre-World Memory

Locked the canonical starting cast and gave them actual lives before the simulation.

### Founders

- Natasha Volkova
- Daniel Reyes
- Elena Sokolova
- Mikhail Antonov
- Sofia Marin

### Added

Each founder begins with:

- identity
- personality
- temperament
- plausible practiced skills
- autobiographical Earth memories
- partial familiarity with other passengers
- subjective memories of the final flight

### Changed

- Removed Ren from the simulation cast.
- Founders remember Earth but know nothing about the new world.
- No starting local routes, resource locations, ecology knowledge, or hidden mechanics.
- Pre-world memories have explicit provenance and negative timestamps.
- The crash exists only as contradictory subjective memory.
- Objective simulation history starts when they wake.
- Clothing remains physical and can get wet, degrade, and affect cold exposure.
- No convenient luggage, phones, knives, lighters, medicine, or survival starter kit.

They know how to be ordinary modern humans.

They are not blank slates.

They are also not survival demigods.

---

## [0.3.1] - Environmental Causality Cleanup

Fixed several places where environmental state was cheating.

### Changed

- Carried water preserves contamination from its actual source.
- Boiling changes the stored batch itself.
- Drinking resolves contamination from the consumed batch.
- Water reliability limits collection.
- Wildlife availability tracks prey population.
- Respiratory illness can spread between people.
- Wounds can become infected.
- Structure repair consumes real materials.

### Not implemented

- Pest simulation

### Verification

- 25 tests passing
- TypeScript typecheck passing
- Production build passing
- Live deployment verified

---

## [0.3.0] - Ecology, Spoilage, Sanitation, and Disease

Made the world capable of punishing bad decisions without needing a narrator to do it.

### Added

- Harvest pressure
- Seasonal resource recovery
- Wildlife pressure
- Food freshness and spoilage
- Cooking
- Smoking
- Drying
- Waste accumulation
- Water contamination
- Water reliability
- Boiling
- Gastrointestinal illness
- Incubation periods
- Symptoms
- Illness progression
- Recovery
- Resistance where modeled
- Hygiene
- Remains decay
- Burial
- Structure degradation
- WORLD ecology diagnostics

Agents get sensory evidence.

They do not get hidden contamination values, diagnoses, or ecology numbers because that would defeat the entire fucking point.

---

## [0.2.3] - Calendar and Biological Time

Locked the local Retrace year.

### Added

- 96-day local years
- Four seasons
- 24 days per season
- Biological aging normalized to local time
- Pregnancy normalized to local biological time
- Postpartum recovery timing
- Calendar-aware simulation systems

### Default playback

```text
1 simulation hour = 1 real minute
1 simulation day = 24 real minutes
1 local year = 96 simulation days
1 local year = 38 hours 24 minutes real time
```

The engine knows this calendar.

The humans do not automatically know shit.

If they want weeks, month names, eras, holidays, or calendars, they have to invent them.

### Verification

- 24 tests passing
- TypeScript typecheck passing
- Production build passing
- Live deployment verified

---

## [0.2.2] - Generational Integrity

Stopped information from teleporting through bloodlines.

### Changed

- Remote births are not globally known.
- Names have to spread socially.
- Child knowledge requires observation, teaching, assisting, or practice.
- Kinship restrictions are enforced.
- Caregiver knowledge remains local.
- Generational learning does not behave like global inheritance.

---

## [0.2.1] - Generational Stabilization

Filled in the messy parts around having actual children instead of treating birth like `spawnAgent()`.

### Added or changed

- Pregnancy progression
- Labor
- Birth complications
- Postpartum recovery
- Infant feeding
- Resource-grounded infant needs
- Developmental action constraints
- Child physical capacity scaling
- Age-specific cognition
- Caregiving
- Attachment
- Orphaning
- Social naming
- Knowledge loss when adults die

---

## [0.2.0] - Generations

Made the simulation capable of continuing after the original five are dead.

### Added

- Dynamic population
- Aging
- Life stages
- Fertility
- Mutual voluntary intimacy
- Conception
- Pregnancy
- Birth
- Infants
- Children
- Adolescence
- Adulthood
- Kinship
- Close-relative reproduction prevention
- Family relationships
- Child identity development
- Temperament development
- Learning by observation
- Learning by assisting
- Teaching
- Practice
- Generational transmission
- Knowledge loss

Kids inherit biology and circumstances.

Not a fucking wiki.

---

## [0.1.0] - World Foundations

This is where Retrace stopped being a fun premise and became an actual persistent simulation.

### Added

- SQLite-backed persistent world state
- Durable Object runtime
- Hermes-backed cognition
- Discrete event scheduler
- Objective resources
- Agent memories
- Beliefs
- Capabilities
- Budget controls
- WORLD observer perspective
- Subjective agent perspective
- Resource conservation
- Consumption
- Hunger, thirst, and biological pressure
- Death
- Injuries
- Treatment
- Weather
- Regional world layout
- Terrain
- Ecology
- Place naming
- Speech
- Trust
- Belief formation
- Building
- Crafting
- Resource regeneration
- Routes
- Pending decisions
- Conversations
- Hearsay
- Stockpiles
- Fire
- Construction
- Resource capacity

### Core rule

This started here and has not changed:

```text
AI chooses intent.
The world resolves reality.
```

An agent can confidently believe something should work.

Reality is under no obligation to agree.

---

# Before 0.1.0: Cardinal

Cardinal came first.

It was the original experiment with autonomous agents, persistent memory, a procedural 200x200 world, biomes, seasons, wildlife, plants, resources, caves, and survival.

One of the first proper runs nearly starved everybody to death immediately.

Useful failure.

Cardinal proved that the idea was worth chasing. It also showed me exactly where the first architecture blurred knowledge, cheated causality, or was simply not built for the kind of long-term history I wanted.

So I rebuilt the experiment.

Retrace is not Cardinal 2.

It is the successor to Cardinal.

Cardinal asked:

> Can autonomous agents survive and create emergent behavior in a simulated world?

Retrace asks:

> If persistent human-like agents live inside a world that never bends reality for them, what kind of history do they make anyway?

---

## Version roadmap

The public version line now roughly follows the major eras of the simulation:

```text
0.1.x  world foundations
0.2.x  generations
0.3.x  ecology and disease
0.4.x  social emergence
0.5.x  technology, auditability, and runtime hardening
0.6.x  externalized knowledge
0.7.x  culture and divergent communities
0.8.x  population genetics and long-run viability
0.9.x  pre-1.0 civilization depth and stabilization
1.0.0  first long-run-ready Retrace release
```

That roadmap is directional, not a promise carved into stone.

The simulation gets to make enough bad decisions already. I do not need the version numbers joining them.
