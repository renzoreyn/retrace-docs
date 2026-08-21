# Changelog

This is where Retrace stops relying on my memory and Git starts doing its fucking job.

Everything below Phase 7D happened before I started the repo properly, so the older history is reconstructed from project milestones.

## Unreleased

### Phase 7D: Resolver and Runtime Hardening

Current work.

The runtime got big enough that adding more features on top of it without cleaning the floor first would be stupid.

#### Working

- Category-based resolver dispatch
- Shared inventory and mass helpers
- Migration failures no longer get silently swallowed
- Bounded transient provider retries
- Safe cognition rescheduling after provider failure
- Unknown provider cost tracked honestly
- Phase 7C causal auditing preserved

#### Still being cleaned up

The first resolver split was mostly a nice-looking doorway back into the same giant basement.

The actual category logic still needs to move out of the monolithic core before I call this sealed.

No new sim features here. Just engine-room work.

# Pre-Git history

## Phase 7C: Auditability and Run Export

Gave the simulation a black box recorder.

### Added

- Run metadata
- Audit schema versioning
- Read-only run summary
- Real ZIP exports
- Deterministic ordering
- `summary.md`
- Objective timeline
- Cognition audit
- Conversation history
- Belief history
- Social history
- Technology history
- Ecology history
- Population history
- Anomaly logging
- Per-agent profiles
- Yearly snapshots
- Debug cognition logging
- Token and cost accounting
- Stable event IDs
- Explicit causal links
- Cognition-to-result event links
- Secret exclusion tests
- Export mutation tests

Known causal chains can now be followed directly instead of doing database archaeology at 3am.

Examples:

```text
cognition
→ action_started
→ drink
→ exposure
→ symptom onset
```

and:

```text
material source
→ experiment
→ design
→ derived design
→ student
```

31 tests passing. Typecheck passing. Production build passing.

## Phase 7B: Material Causality

Fixed a dumb but important flaw where a tool could be crafted from Stone A while the physics quietly used Stone B.

Not anymore.

### Changed

- Exact gathered `resource_id` drives crafted material properties
- Source provenance survives into components and objects
- Local material variation is deterministic
- Generic experiments no longer secretly pick hidden best stats
- Binding material actually matters
- Familiarity affects manufacturing quality
- Partial knowledge makes worse copies
- Derived designs can physically differ

28 tests passing. Typecheck passing. Production build passing.

## Phase 7: Materials, Tools, and Technology Lineage

Technology stopped being a label and started being physical.

### Added

- Material properties
- Local variation
- Tool performance
- Wear and durability
- Repair and maintenance
- Composite tools
- Design records
- Parent design lineage
- Experimentation
- Failed experiments
- Artifact inspection
- Reverse engineering
- Teaching
- Observation
- Imperfect copying
- Maker familiarity
- Technology loss
- Rediscovery
- Remote divergence

If the only person who knows how to make something dies, the world can genuinely lose it.

That is the point.

## Phase 6D: Social Boundary Cleanup

Finished the first proper social foundation.

### Fixed

- Remote promise outcomes no longer create psychic trust changes
- Borrowing and returns create subjective possession evidence
- Solo work does not magically count as influence
- Influence is based on actual observed following
- Child norm learning is weaker and age-gated
- Apologies do not refill trust like a health potion

Still no hardcoded leaders, governments, laws, factions, owners, or currencies.

## Phase 6C: Subjective Social Meaning

Made social reality actually subjective.

### Added or fixed

- Possession expectations
- Norm beliefs
- Missing-object discovery without psychic thief knowledge
- Real gifting and physical transfer
- Object history
- Objective promise state separated from subjective awareness
- Localized social consequences

## Phase 6B: Social Causality Cleanup

Removed shortcuts that were getting too clever for their own good.

- Structured promises
- Scoped permission
- Objective promise tracking
- Perception-dependent social knowledge
- Evidence-based influence
- Subjective possession

## Phase 6: Settlement and Social Emergence

Added the substrate for communities without spawning institutions from nowhere.

- Habitation
- Abandonment
- Object history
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

No `population > 20 = government`.

Never.

## Phase 5C: Founders and Pre-World Memory

Locked the actual founder cast.

- Natasha Volkova
- Daniel Reyes
- Elena Sokolova
- Mikhail Antonov
- Sofia Marin

They remember Earth.

They do not know the new world.

The crash exists as contradictory subjective memory. Objective simulation history starts when they wake up.

No luggage. No convenient knives. No magic survival starter pack.

## Phase 5B: Environmental Causality Cleanup

Fixed some world-state bullshit.

- Carried water keeps its real source contamination
- Boiling changes the actual stored batch
- Drinking uses the batch, not the location
- Water reliability limits collection
- Wildlife availability tracks prey population
- Respiratory illness spreads
- Wounds can infect
- Repairs cost actual materials

## Phase 5: Ecology, Spoilage, Sanitation, and Disease

The world learned how to punish bad decisions.

- Harvest pressure
- Seasonal recovery
- Wildlife pressure
- Food spoilage
- Cooking
- Smoking
- Drying
- Waste
- Water contamination
- Boiling
- GI illness
- Incubation
- Symptoms
- Recovery
- Hygiene
- Remains decay
- Burial
- Structure degradation

Agents get sensory evidence.

They do not get hidden disease labels and database numbers.

## Phase 4D: Calendar and Biological Time

Locked the local year.

```text
96 days per year
4 seasons
24 days per season
```

Pregnancy, aging, childhood, and postpartum timing all use the local biological year.

The engine knows the calendar.

The humans do not automatically know shit.

## Phase 4C: Generational Integrity

Stopped knowledge from teleporting through bloodlines.

- Remote births are not globally known
- Names spread socially
- Child knowledge requires real learning
- Kinship restrictions enforced
- Caregiver knowledge stays local

## Phase 4B: Generational Stabilization

Added the messy bits around having actual children.

- Pregnancy progression
- Labor
- Birth complications
- Postpartum recovery
- Infant feeding
- Child physical limits
- Age-specific cognition
- Caregiving
- Attachment
- Orphaning
- Social naming
- Knowledge loss on death

## Phase 4: Generations

Made the world capable of outliving the founders.

- Aging
- Fertility
- Pregnancy
- Birth
- Infants
- Children
- Adolescence
- Adults
- Kinship
- Family relationships
- Child identity
- Temperament
- Teaching
- Observation
- Assisting
- Practice
- Generational transmission

Kids inherit biology.

Not a fucking wiki.

## Phase 3F: World Foundations

This is where Retrace became a real simulation instead of a cool idea.

- Persistent SQLite world state
- Durable Object runtime
- Hermes cognition
- Event scheduler
- Resources
- Memories
- Beliefs
- Capabilities
- Budget controls
- WORLD view
- Subjective agent view
- Resource conservation
- Hunger and thirst
- Death
- Injuries
- Treatment
- Weather
- Terrain
- Ecology
- Place naming
- Speech
- Trust
- Building
- Crafting
- Routes
- Conversations
- Hearsay
- Stockpiles
- Fire
- Construction

The rule started here and never changed:

```text
AI chooses intent.
The world resolves reality.
```

# Before Retrace: Cardinal

Cardinal came first.

It had autonomous agents, a procedural 200×200 world, biomes, seasons, wildlife, resources, caves, memory, survival, and exactly enough chaos to prove I wanted to keep going.

It also showed me what I did not want to fake anymore.

Retrace is not Cardinal 2.

It is the successor to the experiment.
