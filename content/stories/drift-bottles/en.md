---
title: "Ideas Cast Adrift: Arthur and the search for open systems"
dek: From architecture to distributed systems, from CellScript to a new L2 experiment. What Arthur hopes to leave behind is not a single project but engineering work that others can pick up, inherit and keep developing.
projects:
  - cellscript
  - utxoplay
person:
  name: Arthur Zhang
  links:
    talk: arthurzhang
voice: narrative
author: Yixiu
published: 2026-12-06
talk: https://talk.nervos.org/t/ideas-cast-adrift-arthur-and-the-search-for-open-systems-arthur/11445
---

Some people enter an ecosystem because they see a clear opportunity.

Others follow a technical problem that will not let them go, and one day realise they have walked into a new field.

Arthur is closer to the second kind.

Over several hours of conversation we talked about architecture, programming languages, distributed systems, personal freedom, open standards and CKB's Cell model. At first these topics seemed far apart. As the conversation went on, one theme kept coming back:

**How do you design a system open enough that what is created today becomes the ground for what is created tomorrow?**

This is not only how Arthur thinks about technical architecture. It is a view of engineering he has built up over many years.

## Learning the beauty of systems from architecture

Arthur started programming early.

At thirteen or fourteen he was teaching himself C and Linux. His father was an early radio engineer, a geek by the standards of his day, and Arthur grew up with a natural curiosity about the world of technology.

At university he kept following distributed systems. Bitcoin and Ethereum made the debate about scaling distributed systems much richer, and set him thinking: how can computer systems be organised so that participants who do not trust each other can still work together?

After graduating, though, he did not go straight into software.

He went into a field that looks only loosely connected to computers: architecture.

There he worked on parametric design and building information modelling (BIM), on school and property projects. Architecture showed him another kind of complex system. A building is not just a drawing or a facade. It is space, structure, pipes, materials and human activity, and the constantly shifting constraints between them.

Arthur later realised that architecture and software architecture have some unexpected things in common.

He particularly remembers two opposing aesthetics in architecture.

One hides complexity. Pipes, equipment, structural joints and connections all disappear into walls and ceilings. What people see is a clean, complete space with few traces of the technology behind it.

![One aesthetic hides complexity: pipes and services disappear into walls and ceilings, leaving a clean space.](./hidden-services.webp)

The other holds the opposite view: a building's structure, functions and workings can themselves be part of its beauty.

His example is the Centre Pompidou in Paris.

The building puts many services that are normally hidden inside on its outside, colour-coded by what they carry: air, water, electricity and people. The machinery that usually belongs backstage became part of the building's visual language.

![Centre Pompidou, Paris: the ducts for air, water, power and people run outside the building, each in its own colour.](./centre-pompidou.webp)

Another is the Nakagin Capsule Tower by Kisho Kurokawa.

The building consisted of two cores and a series of prefabricated capsules, each of which was designed to be replaced on its own. Kurokawa wanted a building that was not fixed forever once finished, but an organic system that could keep renewing and evolving.

Arthur says there is already a little of the Cell's metabolism in that.

![Nakagin Capsule Tower, Tokyo: prefabricated capsules hung on two cores, each one designed to be independently replaceable.](./nakagin-capsule-tower.webp)

These two examples later became a key to understanding his design ideas.

In software we can likewise choose to hide the underlying complexity, letting developers work through familiar syntax and abstract interfaces. Or we can choose to keep the structures that really matter visible.

Arthur is not against abstraction. On the contrary, he wants the compiler to take care of tedious engineering details. What he does not want is for abstraction to hide the most important workings of the system along with them.

**Some complexity deserves to be hidden. Some structure should be seen.**

This aesthetic later became an important starting point for CellScript.

## Looking for an open order

Beyond architecture, Arthur has long cared about a larger question: **how can people stay free to move between different social and economic orders?**

As a student he lived in several different communities in Australia and met people from many cultures, faiths and intellectual backgrounds. His history teacher in his foundation year had fled the Second World War with his parents as a child and later settled in Australia, and the school kept a culture that encouraged teachers and students to talk outside class.

They talked about classical philosophy, the history of religion and modern political thought, and questioned ideas that seemed self-evident from the standpoint of different intellectual traditions.

Those experiences slowly made Arthur realise that **where a person is born, how they are educated, which currency they use and which community they belong to are often not things they choose.**

So can a person meet their responsibilities and honour their commitments, and still be free to choose another way of life and another economic order?

He was drawn early to the decentralised ideals of the cypherpunks. To him, what blockchains mean does not depend entirely on the price of an asset. It lies in the possibility of an alternative order.

Even if someone chooses to keep living within the existing social and economic system, having a workable way out changes their relationship with that order.

Later, these seemingly philosophical questions gradually found concrete expression in his engineering.

**How is ownership of an asset defined? How does an identity persist? How is the boundary of an authorisation verified? When participants stop cooperating, can a system let people leave safely?**

These questions began to connect with the distributed systems, ledger models and programming languages he knew.

Arthur's preference for open systems took shape through these experiences too.

He particularly admires RISC-V.

RISC-V does not try to dictate in advance how every processor should be built. It first defines an open instruction-set architecture and leaves room for different hardware implementations, standard extensions and custom instructions.

Participants can have different business goals, academic interests and technical paths, and still share a great deal of engineering work.

Today the architecture is used in fields as different as embedded devices, high-performance computing, blockchain virtual machines and zero-knowledge proofs.

Some of those uses were probably not fully foreseeable by its original designers.

What Arthur admires is exactly this restraint.

**A good open system does not need to know in advance what the future will bring. What it needs to do is establish clear enough consensus where it is necessary, and leave room for a future nobody knows yet.**

**It does not make every decision for the future.**

## At CKB, familiar questions and new possibilities

Arthur's career has turned a few times as well.

After 2020 he returned to his hometown to help build quantitative finance systems. CKB's mainnet had not long launched, and he also began working with financial systems around crypto.

Later he worked on commercial projects based on RGB and the Lightning Network, and studied Kaspa, GHOSTDAG consensus, payment channel networks, and architectures such as Sui and Aptos.

That exploration brought him into contact with many ledger models and execution environments, and one question kept growing more prominent:

When we want to build complex applications, is the classic UTXO model flexible enough in native state expression and programmability?

He and his colleagues set out to find an architecture that **kept the strengths of the UTXO model in resource boundaries and state changes, while natively supporting richer state expression and Turing-complete computation.**

Then they found that such an architecture already existed.

**It was CKB.**

CKB's Cell model, its RISC-V virtual machine and the programmable space it offers connected several directions Arthur had been interested in for a long time.

What Arthur values most is the restraint of the Cell model.

A Cell is a resource with a clear boundary, with its own data, capacity, authorisation logic and state constraints. It can be created, consumed, and reappear in a new state.

At the same time, Lock Script and Type Script carry different responsibilities: the first decides who may control a resource, the second defines the rules the resource must obey.

In doing so, the Cell model returns much of the authority to define semantics to developers.

This design does not decide in advance, on developers' behalf, what every asset, application or protocol should look like.

Developers can decide what a resource is, how it comes into being, how it evolves, and under what conditions it ends.

In this Arthur saw a direction he recognised: a system whose underlying rules are clear, but which is in no hurry to make decisions for the applications above it.

He also saw that this openness would need better tools to really work.

And so CellScript began.

## CellScript: keeping the important structure visible

In 2025 Arthur had a stretch of time off.

He started designing CellScript.

At first it was not a project with a complete business plan or a clear goal for ecosystem growth. For him it was, above all, an attractive intellectual and engineering challenge:

Could he design a language elegant enough to describe the logic of Cell contracts running on a RISC-V VM at the lowest possible cost of abstraction, while keeping the underlying computational model transparent?

He wanted the compiler to handle tedious engineering details for developers, without hiding the Cell's resource boundaries, constraints and life cycle, or the relationships between state changes.

Along the way he made some decisions that he later reversed.

For example, an early minting contract used a Rust-style mutable reference:

`&mut MintAuthority`

For developers who know Rust or Move, this is natural. It expresses an authority object that can be modified.

But Arthur came to see that it made it easy for developers to overlook an important fact of the Cell model: a state change is not a simple modification of an existing object. It happens by consuming old Cells and creating new ones.

So he changed the expression to:

`auth_before` and `auth_after`

Developers have to describe the state before and after the change explicitly, and the relationship the two must satisfy.

Another example came from the effect system.

An effect system can be understood as a way of statically analysing what a program does. Where a type system describes the data a program works on, an effect system describes the outside resources it interacts with. In CellScript it has evolved into three dimensions: reading the transaction context, operating on the life cycle of Cells, and process operations.

None of this needs to be declared by hand. The compiler infers it from the code and the relationships between calls, and other checkers can independently verify it again. It is a foundation for security analysis, interface compatibility and judging what can run in parallel.

Early on, he tried to sort contract behaviour into a few preset categories, such as read, modify, create and destroy. But in more complex contracts a single operation can involve several resource relationships at once, and simple categories end up limiting what can be expressed.

In the end he dropped the preset categories. Instead the compiler infers the concrete behaviour from the code and generates a machine-readable description of its effects.

The two changes look like small details of language design, but they share one principle:

Do not sacrifice faithful expression of the underlying computational model to make an abstraction look familiar or tidy.

Arthur believes a programming language is not only a tool for making machines execute instructions. It is also a tool for thinking. The forms of expression a language offers shape how developers understand and organise real problems.

He later began to judge abstractions by a stricter standard:

When the execution environment changes, when participants no longer fully trust each other, or when someone stops cooperating, can this abstraction still say accurately what happened? What rights does each party have? What information does someone else need to verify the result independently?

In the Nervos family of protocols, producing a computation's result, authorising it, verifying the state and finally achieving the intended effect can be done by different participants.

That means a language has to express not only what a program did, but also the identity of resources, the causes of change, the scope of authorisation, and the conditions verification depends on.

Arthur once summed up this relationship in a sentence:

**“The territory of freedom needs rules to define and provide it.”**

**Clear rules do not necessarily mean more restriction. On the contrary, only when every participant's rights and responsibilities are clear enough can they act on their own, without depending on someone else's continuing permission.**

That is what he hopes CellScript can help developers do: make the important structures easier to see, understand and verify.

And this information should be usable not only by people, but also by AI tools and other automated systems.

```
action merge(a: Token, b: Token, to: Address) -> merged: Token {
    verification
        require a.symbol == b.symbol, "symbol mismatch"
        require b.amount <= U64_MAX - a.amount, "amount overflow"
        let total = a.amount + b.amount
        consume a
        consume b
        create merged = Token { amount: total, symbol: a.symbol } with_lock(to)
}
```

## From one contract to cooperation between protocols

CellScript also gradually led Arthur to bigger questions.

**If a Cell can be understood by different protocols, can it also obey the constraints of several protocols at once?**

Arthur has tentatively called this idea **Polytype**.

Imagine a token that is subject to a vesting protocol and is also used as collateral in a lending protocol.

At least three different sets of rules now have to work at the same time:

- the asset protocol defines how the token is issued and conserved;
- the vesting protocol decides when the token can be unlocked;
- the lending protocol sets the conditions under which the collateral can be released.

These rules should not necessarily be kneaded into one huge contract. Each has its own job, yet together they need to form verifiable constraints on the same resource.

The classic Cell model is not incapable of this. Developers can compose it with extra Cells, custom locks or wrapping protocols.

But as the number of protocols grows, new protocols often have to adapt to design decisions made by earlier ones. Different teams also have to coordinate again and again to make sure their constraints combine correctly.

Polytype explores another possibility: **letting a Cell carry multiple Type constraints, so that different protocols can each express their own verification responsibilities.**

Related to this is the Metatype experiment. Arthur and members of the community have revisited the design ideas behind Metatype, trying to rebuild part of its verification semantics inside an ordinary Type slot with the computing power of today's CKB-VM.

These experiments still face problems of compatibility, execution cost and compositional safety. In particular: **when several constraints are each reasonable on their own, they are not necessarily still reasonable together. Protocols may conflict in meaning, even to the point of trapping resources or making some legitimate state transitions impossible.**

Open composition brings more possibilities, and new responsibilities.

Arthur believes **protocol developers have to take semantic compatibility seriously, while the underlying system must still guarantee complete verification, determinism and resource boundaries.**

This is not a question with a final answer yet. For Arthur, it is a direction worth continuing to explore through engineering.

Behind this direction is a concept Arthur cares about deeply: **open-world composability**. A resource created today may one day take part in protocols its original designer never foresaw — and in doing so, it keeps its original identity and its verification rules.

In his view, this connects directly to the earlier discussion of RISC-V and open systems.

## Why build a new L2?

If the goal is to explore how the Cell model can evolve, why not do it directly on CKB L1, or build on an existing L2?

Arthur's answer is not that the existing ecosystem lacks effort. It is that the questions he wants to study reach into the ledger model and the execution protocol themselves.

Besides Polytype and Metatype, he is very interested in one more question: shared state.

**Can developers keep the Cell's resource boundaries and explicit state transitions, and still express more naturally that many participants keep accessing the same logical state, and that different states evolve in parallel?**

That touches the relationship between transaction ordering, state dependency graphs, parallel scheduling and consensus.

To study these questions fully, he needs an environment where the ledger, the virtual machine, the transaction structure and the consensus mechanism can all be adjusted together.

That is why he decided to build a new L2.

He wants this L2 to be more than an environment for faster execution. He wants it to be a laboratory for the evolution of the Cell model.

In such an environment, new transaction structures, verification rules and ways of organising resources can be tried, and then tested against real applications and heavy loads to see what they are worth and where they fall short.

If the experiments succeed, what flows back to CKB L1 need not be one new feature. Parallel verification, the organisation of shared state, cross-protocol interaction, state proofs, compilers and developer tools could all become engineering work others inherit.

Arthur has also imagined a protocol family made of different execution environments:

- an off-chain execution environment with shared VM semantics, operating at millisecond timescales;
- a high-performance Cell-based L2 that confirms in seconds;
- CKB's proof-of-work L1, providing state security, final settlement and a cryptographic source of entropy.

Each environment could have its own performance, ways of cooperating and security model, while sharing a good deal of computational and verification semantics.

This is still a blueprint under exploration, not a system that already exists in full. But it reflects something Arthur hopes for: **different systems do not need identical internals, nor one central coordinator designing them all. As long as the underlying semantics are clear enough, they have a chance to work together in a larger whole.**

## Engineering that can be inherited

At this point a deeper theme emerged.

Arthur came back to it several times: **the real compounding of an ecosystem comes from engineering work that can be inherited.**

If what a project produces can only be understood and maintained by its original team, its value easily disappears when the team changes.

But if the underlying semantics can be understood by different systems, if specifications can be implemented independently, and if tests and security research can be reused by other teams, then one project's exploration can become another project's starting point.

That is why he cares so much about open standards and shared semantics.

In his view, execution, transaction ordering, the organisation of consensus and security models can vary enormously. But if different systems cannot understand each other even on the most basic things — the identity of resources, state transitions and the obligations of verification — cooperation across protocols will hardly happen.

It reminded me of what he had said earlier about RISC-V.

The value of RISC-V is not that it designed every future application in advance, but that it lets different people build, on a common foundation, things nobody could necessarily have foreseen.

Arthur has also used Minecraft's redstone to explain this.

The game's designers provided only a few basic parts with clear, composable behaviour. As players explored, they used those parts to build automatic farms, logic circuits, even computers.

One player's circuit could become a component of another player's more complex machine. Basic parts are combined again and again, new structures appear, and those structures become the ground for the next round of creation. In the end the game's possibilities went far beyond what its designers imagined.

This is what he means by emergence.

**For an open ecosystem, what matters may not be planning every possible application in advance, but providing a set of foundations that are reliable, composable and inheritable enough.**

Developers can not only use existing primitives, but also create new local rules and contribute them to others.

Then the ecosystem's growth no longer depends entirely on one team shipping new features. It can accumulate through countless independent explorations.

**Every exploration has a chance to become someone else's starting point.**

## Designing a system is designing a way to find the truth

Near the end of the interview I asked Arthur why he chose to build a new L2 himself, rather than staying with theoretical research or partial experiments.

His answer brought me back to his years in architecture. Working with architects, he had learned an idea that influenced him deeply, and that later became a way of thinking when he designs systems:

*How do you design your own design process?*

He also quoted the architect Cesar Pelli:

*The finished building is my severest critic.*

For Arthur, a designer cannot stay inside their own ideas. You need to actually make the work, let it exist independently of your thoughts, and let reality test it. Only then do you have the chance to fully understand your own design.

Papers, partial experiments and theoretical reasoning all have value, but building a complete system often yields fragments of truth that could not be found any other way. A design that looked elegant may show its problems once it runs; an unexpected constraint may change how you understand the whole system.

So for Arthur, building systems is not only the result of research. It is the method.

He does not start with a complete set of answers and then implement them to plan.

Instead, by building, observing, verifying and correcting, he gradually discovers the problem he really wants to solve.

That may also explain why his exploration has spread from a programming language to the ledger model, and on to execution environments and consensus.

Each step forward meets new problems, and each attempt may change what he understood before.

## Ideas Cast Adrift

At the end of the interview I asked Arthur what he hopes to leave behind in the Nervos ecosystem.

He has few preconceptions about his own role.

**What he hopes to leave is engineering and research that can stand the test of time. Even if one day he leaves for another field, these things can still be used and developed by others.**

When we talked about developers who have just arrived at CKB, he did not offer a standard answer.

Everyone, he said, has their own experiences, interests and answers to look for.

Then he used a striking image:

“**My mentality is more like throwing bottles with ideas inside into the ocean, because over the years I have picked up many bottles left by people before me.**”

I love this image.

It recalls why he admires RISC-V and why he cares about open systems, and it explains why he keeps returning to engineering that can be inherited.

He does not expect those who come after him to follow the path he took, and he does not intend to decide for them what the future should look like.

He simply hopes to finish the work he is doing well, put the ideas and engineering worth keeping into the bottle, and give them a chance to be picked up by someone else.

Where those bottles end up, who finds them and what new ideas they spark may not be for their first maker to decide.

Before we finished, he left one piece of advice for developers who have just arrived at CKB:

**“Always finish the work you start, and let your ideas take on a life of their own.”**

From one person's curiosity to a programming language; from a ledger model to cooperation between protocols; from an engineering experiment to an open ecosystem where more people can keep creating.

Perhaps this is what Arthur wants to leave behind:

not a road already planned, but starting points worth picking up.

And who will find the next bottle, and where will they take it?

We will leave that to the future.
