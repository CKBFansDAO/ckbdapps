---
title: "At First, He Just Thought It Was Cool: Tea and Quantum Purse"
dek: From testing CPUs to building a quantum-resistant wallet, Tea has often been driven by simple curiosity. Sometimes he just wants to see how something works. Sometimes he wants to use something that doesn't exist yet.
projects:
  - quantumpurse
  - nervdao
person:
  name: Tea
  links:
    github: tea2x
voice: narrative
author: Yixiu
published: 2026-12-27
disclosure:
  en: Tea's responses have been lightly edited for grammar and clarity.
  zh: 为便于阅读，本文对 Tea 的部分回答做了轻微的语法和措辞调整。
---

One word kept coming up in my conversation with [Tea](https://github.com/tea2x).

Cool.

That was Tea's reaction when he discovered that on CKB, you could take an existing cryptography library, compile it for RISC-V and run it right there on the blockchain.

Then someone asked if he'd be interested in building a quantum-resistant wallet for CKB. He said yes almost immediately.

His reason sounded familiar.

That wallet is [Quantum Purse](https://www.quantumpurse.org/).

If quantum computers one day become powerful enough to threaten much of the cryptography we rely on today, how will we keep our digital assets safe?

Tea's introduction to the subject was rather more casual.

He'd seen something he thought was cool, and he wanted to know how it worked.

## Fewer and fewer bugs

Years before he came across RISC-V on CKB, Tea tested CPUs for a living. He and his colleagues worked in assembly language and C++, writing software that generated random assembly programs to flush out bugs in a processor.

The trick was to make them both random and runnable.

A processor might have hundreds of instructions, each with its own set of constraints. Then there were all the ways those instructions could interact.

The team had to make sense of all those rules and translate them into code that could generate valid test programs. Tea likens it to fuzz testing, except the bugs they were looking for were in the hardware.

He enjoyed those early days and learnt a great deal from the people he worked with.

Gradually, though, he began to realise that truly mastering the field might take up the rest of his life.

Meanwhile, with each new generation of CPUs, the designers fixed more of the problems the team's software had picked up. They were finding fewer and fewer bugs.

Good news for the testing system, perhaps.

Tea was getting bored.

He wanted to work for a smaller company, on a smaller project.

“It's the desire to build complete products and to be more involved in the bigger picture.”

In early 2021, he left.

## The first time he asked strangers for help

It was the middle of the pandemic. The interviews, the onboarding and the work itself all took place remotely. The new company had about 50 employees, compared with 700 at his last one. Tea liked the change.

It was his first job in crypto. The team was building applications on EOS. Everything about it was unfamiliar, which suited Tea just fine. Here was his chance to explore this new world everyone was talking about. One of his colleagues, a developer with a passion for blockchain, taught him everything he knew.

Less than six months into the job, Tea was asked to bring a stalled EOSIO network back online without losing any of its data.

He dug through the documentation, got in touch with one of the maintainers of the original code repository and reached out to a developer community in his own country. It was the first time he'd turned to strangers in an open-source community for help with a problem at work.

“They were really nice people, maybe even a little surprised that someone came to them with those questions. But they helped me tirelessly.”

It took him a while to piece together what he'd learnt from each of them. Eventually the network came back up, all the data intact.

“Yeah, that was quite a moment. Happy debugging 😃️”

People on different continents, complete strangers to one another, were wrestling with the same problems. What Tea found so refreshing was how readily they shared what they knew. With a little help from each of them, he'd managed to get a whole network running again.

Years later, he still remembers those exchanges fondly.

“Actually, that's one of the things I kind of miss about the pre-AI days of development. Something that took me hours, if not days, of digging through documentation and asking people for help could probably be solved by AI in minutes today.”

## CKB was just sitting there waiting for me

Tea's stint on EOS was short. When the project ran into funding trouble, the team began looking for a new home. Ethereum looked like the safer bet for the business.

“So, we started by building on an Ethereum killer, and when the killer didn't make it, we moved to Ethereum. LOL.”

One of the alternatives Tea had suggested was Godwoken, a Layer 2 network on CKB. The team wanted low fees, fast transactions and compatibility with the Ethereum Virtual Machine (EVM). Godwoken seemed a natural choice.

“Well, I didn't know much about Layer 2s back then, and I probably knew even less about CKB itself. I honestly can't remember how I first came across CKB, but all the promotion around it in 2021 somehow worked on me.”

“CKB felt like a blockchain for big-brain developers back then.”

“But its design choices just felt right to me: PoW, RISC-V, UTXO, state rent, and the founders' long-term vision. Everything seemed so thoughtfully designed.”

“I guess that's what good design feels like.”

RISC-V caught his eye first. He'd long wondered why the EVM was everywhere in crypto. Here was a blockchain whose virtual machine used the RISC-V instruction set.

In his first job, Tea had spent hours poring over the rules for hundreds of CPU instructions and working out how they interacted. What he liked about RISC-V was its simplicity. The base instruction set was small, and you could add new capabilities through independent extensions without complicating the core.

There was one trick Tea found particularly clever.

Say you wanted to use the same signature scheme on CKB that Bitcoin uses. Bitcoin already had a widely used library for the job, libsecp256k1. You could compile that very code for RISC-V and use it in a CKB lock script, the program that sets the conditions for spending an asset.

**“It's kind of cheating, but in an amazing way.”**

I asked if that discovery had changed his sense of what you could build on a blockchain.

“I think it's cool 😃️”

“I was simply impressed.”

CKB would have to wait. The team went with Ethereum.

The move went smoothly. The programming language was familiar, and the tools were already well established.

So what finally got him to take a closer look at CKB?

“Obviously, another funding problem in 2022, around the time of the Luna and FTX crashes. LOL.”

“I was also getting bored again and looking for something more intellectually stimulating. **CKB was just sitting there waiting for me. =))**”

![](./waiting-for-me.webp)

“So I started digging deeper, learning how it worked and building on it. And I've been doing that ever since.”

## Because I wanted to use it

Tea was a big fan of the JoyID wallet. One thing annoyed him, though. He couldn't use it to deposit his CKB into Nervos DAO.

So he built JoyDAO, his first application on CKB, to connect the two.

“First, because I wanted to use it, and second, because I thought it would be a nice project to add to my portfolio.”

Building JoyDAO meant learning the rules of Nervos DAO and CKB's Cell model at the same time.

CKB's Cells build on the concept of unspent transaction outputs, or UTXOs. Even that was a new way of thinking for Tea after working on Ethereum.

“It's an entirely different way of thinking about how a blockchain works.”

“But once you find the right analogy, it starts to make sense. I often think of it as **programmable cash**.”

Pay in cash and you hand over a few notes and get change back. A UTXO transaction works much the same way. You spend existing outputs and get new ones in return. On CKB, a Cell can hold data as well as assets, and you can write a program to specify when and how it can be spent.

From a user's point of view, it was simple enough. Deposit some CKB and withdraw it when the time came.

To make that possible, Tea had to work out which Cells to create when someone made a deposit, what happened to those Cells when they requested a withdrawal and how long they had to wait before they could actually get their CKB back.

Testing withdrawals was another matter.

He could hardly wait 30 days every time he changed a line of code to find out whether he'd got it right.

He ended up having quite a bit of fun figuring out how to make his local node produce blocks faster.

To get JoyDAO working with JoyID, Tea also spent a good deal of time studying the open-source parts of the JoyID software development kit (SDK).

He'd almost figured it all out when along came [CCC](https://github.com/ckb-devrel/ccc), a toolkit for CKB developers.

CCC took care of much of what he'd spent all that time trying to understand.

“It was smooth then.”

Apparently, quite a few other JoyID users had wanted the same thing.

“I'm happy community members found it useful.”

The CKB developer relations team took over JoyDAO and kept working on it. In time it grew into [NervDAO](https://nervdao.com/).

As it turned out, Tea and JoyDAO would cross paths again.

## I assumed someone was building it already

“Well, long before AI could build Quantum Purse in 10 minutes, I actually thought of myself as a toolmaker. A lot of dev tools nowadays can be built with just a prompt, so that role is slowly disappearing.”

That was how Tea began the story of Quantum Purse.

Every so often, in between announcements of Bitcoin's death, another subject would come up in crypto circles.

Quantum computers.

Would the cryptography protecting people's assets hold up if quantum computers got powerful enough?

Tea occasionally joined in. He'd been reading about Cryptape's experiments with a [quantum-resistant lock script based on a signature scheme called SPHINCS+](https://github.com/nervosnetwork/quantum-resistant-lock-script/commit/429938cd928945acd5067d14a6d26f6c3c210691). At the time, he was more interested in the cryptography than in the threat itself.

“I didn't pay much attention because, to me, these were far-fetched theoretical attacks, and I believed we'd all have enough time to migrate.”

One misunderstanding kept coming up. Tea had once seen someone claim that JoyID could use secp256r1 on CKB because the virtual machine had special support for it built in. Now he was seeing much the same confusion over quantum-resistant signatures.

On CKB, developers can write and deploy their own programs to verify signatures. They can do it for the scheme JoyID uses today and for a new post-quantum scheme tomorrow.

Anyone curious to see it in action had a simpler question.

*Where can I try it?*

As Tea put it, “a lock script didn't seem to be enough.”

“It's time to make a wallet. =))”

He'd been thinking about it for a while. He'd even suspected the Foundation was quietly working on one.

Then one day Leigh messaged him to ask if he'd like to build it.

“And I nodded yes almost immediately because, again, it was cool at the time.”

He got in touch with Matt. They talked through a few options and decided a standalone wallet made the most sense. That was the start of Quantum Purse.

**“I assumed someone was building it already. I was surprised I ended up being the one to build it.”**

Then came another message.

“I gotta cook dinner 😃️”

## Fifty years of cryptography, a few weeks of study

“Trust me, I only wanted to check out Cryptape's prototype and understand how it worked. It took me weeks just to scratch the surface of SPHINCS+.”

“That's 50 years of cryptography, as I later found out, so I stopped beating myself up. =)))”

“I was just in awe of the amazing things people could build.”

SPHINCS+ is a digital signature scheme based on hash functions. Tea now had to make it possible for an ordinary wallet user to sign a CKB transaction with it.

When you send CKB with Quantum Purse, the wallet signs the transaction with your key. A lock script on CKB verifies the signature.

The two programs have to follow exactly the same rules, even though one runs on your computer and the other on-chain.

In an earlier [interview with the Spark Program](https://talk.nervos.org/t/ckb-eco-fund-spark-program-spotlight-tea-and-his-quantum-purse/8910), Tea recalled an unexpected snag.

At the time, Tea was using a JavaScript signer in the wallet and an on-chain verifier written in C. He discovered that the original lock script prototype didn't quite match the new standard.

The US National Institute of Standards and Technology (NIST) had standardised a version of SPHINCS+ under the name SLH-DSA. Tea needed a prototype that met the requirements of that standard, [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final).

Fortunately, someone had already implemented the standard in Rust. Better still, Tea could compile that code for RISC-V and run it directly on CKB-VM.

Years earlier, Tea had been delighted to discover that CKB could do much the same thing with Bitcoin's cryptography library.

“It's kind of cheating, but in an amazing way.”

Now he got to try it himself.

He built a compatible prototype using the Rust code and carried on with the wallet. When the updated official lock script became available, Quantum Purse switched over to it.

Even with the signature scheme settled, the wallet and the lock script still had to agree on exactly what to sign.

A CKB transaction contains a good deal of information. The wallet follows a set of rules to turn that information into a single message to sign. Think of it as a fingerprint of the transaction. The verifier has to come up with precisely the same fingerprint.

The official quantum-resistant lock script used a procedure called `CKB_TX_MESSAGE_ALL`. Tea was about to write his own implementation for the wallet when he discovered that Xuejie had already written a Rust library for it. By running Xuejie's code in WebAssembly, Tea finished the Quantum Purse prototype sooner than he'd expected.

Written by different people, at different times and for different purposes, these pieces of code were coming together in Quantum Purse like Lego bricks.

A quantum-resistant wallet was taking shape.

## Coming full circle with Nervos DAO

One of the features Tea wanted in Quantum Purse was support for Nervos DAO. He knew exactly what that involved.

When he built JoyDAO, Tea had followed the protocol specification and constructed the deposit and withdrawal transactions by hand. He knew how easy it was to make a mistake, and he wasn't particularly keen to go through it all again.

His first instinct, funnily enough, was to sit down and write the whole thing from scratch.

By then, NervDAO was live and fully open source. The code for building those transactions was there for him to use.

To use that code in Quantum Purse, Tea wrote a CCC adapter.

The very toolkit that had turned up just as Tea was about to figure out the JoyID SDK was proving useful once again.

CCC gives applications a common way to talk to wallets. An app can put together a Nervos DAO deposit, for instance, and leave each wallet to handle its own keys and signatures.

With CCC, Tea brought together his own SPHINCS+ signer and a CKB light client running in WebAssembly. It was an unusual combination at the time, but CCC's architecture allowed for that kind of customisation. [Hanssen](https://talk.nervos.org/u/hanssen) gave him some helpful feedback along the way.

Today, Quantum Purse's built-in support for Nervos DAO relies on code maintained by the NervDAO team.

Years earlier, Tea had built JoyDAO because he wanted to deposit CKB into Nervos DAO using his favourite wallet, JoyID. Other developers had taken over the little app and carried on working on it.

Years later, here he was again, trying to make much the same deposit into Nervos DAO. Only now, he could use the code those developers had written.

This time he'd built the wallet, too.

I told Tea that building a quantum-resistant wallet when the threat still seemed so remote struck me as remarkably far-sighted.

The first thing Tea mentioned was how many people had been involved.

“It's a coordinated effort, and a lot of people have contributed to it. Of course it's very relevant now, and it feels good to see where we are.”

![](./full-circle.webp)

## How long should the password for a quantum-resistant wallet be?

Most of us have seen these two fields before.

*Choose a password.*

*Confirm your password.*

Tea had to decide how short a password he was willing to accept.

He'd spent a great deal of time figuring out how to sign transactions. Before users could sign a single one, though, they needed a way to protect their private keys.

In Quantum Purse, that protection depended on the password they chose. Ideally, Tea wanted it to be as strong as the signature scheme itself. That could mean asking people to use very long passwords and to rethink how they kept track of them.

Letting people choose shorter passwords would make it easier to get started.

Tea explained his concern in the [Spark Program interview](https://talk.nervos.org/t/ckb-eco-fund-spark-program-spotlight-tea-and-his-quantum-purse/8910).

**“Allowing for shorter passwords puts users at risk too and can even negate the whole point of Quantum Purse.”**

What good would a quantum-resistant wallet do if someone lost their assets to a weak password long before a quantum computer posed a threat?

At the time, Quantum Purse raised the minimum to 20 characters and added a few checks to weed out some particularly weak choices. Even at 20 characters, a familiar phrase and a string of randomly chosen characters can be worlds apart in strength.

Tea also had to consider where people would type their passwords.

Back when he was building JoyDAO, one of the things Tea loved about JoyID was how easy it was to use. With passkeys, people could open their wallet the same way they unlocked their phone or computer.

At the time, though, the signature scheme behind those passkeys couldn't meet Tea's requirements for a quantum-resistant wallet.

He also had reservations about running a password-based wallet in the browser people used every day.

He settled on a desktop app. Keeping the wallet separate, he hoped, would give him more control over how it interacted with other applications and when it could use the keys.

With the CKB light client, the wallet could also verify the data it needed without having to run a full node.

What had drawn Tea in was a particularly cool piece of cryptography. Now he was thinking about people's computers, their browsers and what they might type into a little box.

## Before the bandits arrive

A weak password can get you into trouble today. How long before a quantum computer poses a real threat to the assets in that wallet?

No one knows for sure. When Tea first came across post-quantum cryptography, he thought everyone would have plenty of time to make the switch. He still hears people say the danger is a long way off and that if Bitcoin goes down, the banks will go down with it.

“Shared risk is the least scary.”

Tea sees things a little differently when it comes to assets people intend to hold for years.

“It's like welcoming bandits to break into your safe just to see if it's bandit-resistant. =))”

![](./before-the-burglar.webp)

There's a further complication for a system that's been running for years.

The valuables are already in the safe.

A new signature scheme doesn't automatically protect assets secured under the old one. That raises a second question about timing.

**How long will it take us to get ready?**

Cryptape started with a prototype of a quantum-resistant lock script. Today, anyone can download a wallet, create an address and use it to send and receive CKB.

In between lies the entire story of Quantum Purse.

Getting more wallets and apps to support a new signature scheme takes time, too. People need time to understand what's changing and, where necessary, to move their assets. All the while, the old system has to keep running and people have to be able to use their money safely.

Tea pointed out that some of the big tech companies have already begun the switch.

“You're using post-quantum cryptography without even realizing it today.”

I thought back to that message from Leigh and how readily Tea had said yes.

Had he felt that same sense of urgency back then?

“No, I did not.”

“I was only interested in the crypto itself.”

“It evolved as I explored it.”

## This time, someone was already building it

You can send and receive CKB in Quantum Purse and use Nervos DAO right there in the wallet. But what if someone builds an app tomorrow that you'd love to try?

Tea can hardly build every new app into his wallet.

Plenty of CKB apps already use CCC Connector to talk to different wallets. Quantum Purse uses the core of CCC, so much of what it needs to sign transactions for those apps is already in place.

Tea had deliberately chosen to keep Quantum Purse outside the browser. A web version was technically possible, he explained. His concern was isolation.

Could a desktop wallet work with browser-based apps without giving up that isolation?

Hardware wallets gave him a useful example. An app on your computer puts a transaction together. You check it on the device, approve it and the device sends the signature back. The private key stays put.

Tea wanted native wallets to work with CKB applications in much the same way.

**And this time, someone really was working on it.**

“It's Khie. Hanssen made it.”

Tea expected Hanssen's [Khie](https://github.com/Hanssen0/khie-mobile) protocol to make it easier for native wallets like Pocket Node and Quantum Purse V2 to connect to apps built with CCC.

When we spoke, Tea was still working on V2. He wanted a faster, safer and more capable wallet that was also easier to use.

In a way, it was the same problem Tea had run into years earlier, when he built JoyDAO.

You've found a wallet you like. Then you come across an app you'd like to try.

You'd expect them to work together.

If the wallet and the app could talk to each other directly, perhaps the next person in Tea's shoes wouldn't have to write a JoyDAO of their own.

## At first, he just thought it was cool

When Tea first came across CKB, he didn't yet understand all the thinking behind its design.

But he already liked it.

“I guess that's what good design feels like.”

He wanted to use JoyID to put some CKB into Nervos DAO, so he wrote himself an app. He was curious about how a quantum-resistant lock worked and spent the next few weeks reading up on cryptography.

Back then, a quantum attack seemed a long way off.

Once he started building the wallet, though, he found himself worrying about something much more immediate.

What if someone chose a weak password?

Some things you only figure out as you go. Other questions don't even occur to you until you've built something yourself.

As we were wrapping up, I asked Tea to sum up, in a sentence or two, what he'd learnt from his years building on CKB. I also asked what advice he'd give a developer just starting out.

“I don't know. I don't often look back. =))”

“Everyone seems to have all the answers in this AI era.”

“I guess your feelings about CKB matter most. 🫡️”

Then he turned the question back on me.

“What do you feel? =)))”

![](./what-do-you-feel.webp)
