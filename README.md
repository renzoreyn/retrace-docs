# Retrace

Retrace is a civilization simulation built around five ordinary people who wake up in a world they know nothing about.

They still remember Earth, their jobs, their families, the flight they were on, and all the boring normal knowledge a real person would carry with them. What they do not get is a survival manual for the new world. Nobody knows which water is safe, which plants are useful, where anything is, or what the weather is about to do.

From there, I mostly get out of the way.

The AI controls what each person wants to try. The simulation controls what actually happens. If someone confidently decides a berry looks edible, reality does not politely rewrite itself to agree with them.

That gap between what people believe and what the world actually is is basically the entire point.

## How it works

Retrace runs on a pretty simple rule:

```text
person decides what to try
        ↓
the world resolves it
        ↓
they experience the result
        ↓
memory, belief, trust, knowledge, and consequences change
```

The interesting part is everything that starts happening after that loop runs for years.

Somebody can learn something useful and teach it badly. A child can grow up hearing a completely wrong story about the founders. Two settlements can split apart and slowly disagree about the same history. A useful technique can disappear because the only person who knew it died before passing it on.

None of that needs a scripted storyline.

## What the world already supports

Retrace already has enough systems that the five founders are not just standing around waiting for chat prompts.

There is hunger, thirst, fatigue, injury, illness, hygiene, aging, pregnancy, birth, childhood, caregiving, death, weather, seasonal ecology, food spoilage, contaminated water, resource depletion, settlement formation, social trust, arguments, promises, gossip, ownership expectations, tools, crafting, experimentation, repairs, technology lineage, and knowledge loss.

Children do not inherit a copy of their parents' brains. They learn by watching, helping, being taught, practicing, and occasionally getting things wrong.

Tools are also physical rather than just labels. Different stone, wood, or binding materials can produce different results, and those differences can survive through copied designs and later generations.

## What I am deliberately not hardcoding

I do not want Retrace doing stuff like:

```text
population reached 20
government unlocked
```

or:

```text
somebody invented a tool
everyone now knows it
```

or:

```text
child born
child automatically knows family history
```

If a government-like structure ever appears, people need to actually behave in a way that produces one. If a religion appears, it needs to come from belief, ritual, memory, fear, misunderstanding, tradition, or whatever else the people build themselves. If a tool becomes common, somebody had to teach it or somebody else had to figure it out.

Basically, I am trying very hard not to fake the interesting part.

## Why Cardinal became Retrace

Cardinal was the first version of this experiment.

It already had autonomous agents, a large procedural world, ecology, memory, resources, and survival. It also made it painfully obvious where the architecture was cheating. Knowledge blurred together too easily, causality was not strict enough, and long-term history was hard to trust.

One of the early runs almost starved everybody immediately, which was honestly useful. It proved that the world could produce consequences, and also that I wanted to rebuild the whole thing with much stricter rules.

Cardinal asked whether autonomous agents could survive in a simulated world.

Retrace is asking what happens after survival stops being the only interesting problem.

## What comes next

The next major system is externalized knowledge.

That means physical markings, maps, records, symbols, copying, and eventually literacy. Once that exists, information can survive outside a person's head, which means future generations can inherit records they understand, misunderstand, copy badly, preserve carefully, or eventually forget how to read at all.

That is probably the point where Retrace starts becoming less of a survival sim and more of an actual history machine.
