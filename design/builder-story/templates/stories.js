// One entry per published story. Add the next one here, then run `node design/builder-story/export.mjs 02`.
// title: the story title. quotes: sentences in the builder's own words, copied exactly from the published story;
// the first is used on the cover, all of them become quote cards.
window.STORIES = {
  "01": {
    slug: "drift-bottles",
    name: "Arthur Zhang",
    project: { en: "CellScript · Myelin", zh: "CellScript · Myelin" },
    title: {
      en: "Ideas Cast Adrift: Arthur and the search for open systems",
      zh: "把想法装进漂流瓶：Arthur 与开放系统的探索",
    },
    quotes: [
      { en: "The territory of freedom needs rules to define and provide it.", zh: "自由的疆域，是需要规则来定义和提供的。" },
      {
        en: "My mentality is more like throwing bottles with ideas inside into the ocean, because over the years I have picked up many bottles left by people before me.",
        zh: "我的心态可能更像是往海里扔一些装着思想的漂流瓶，因为在过去很多年里，我自己也捡起过许多前人留下的漂流瓶。",
      },
      { en: "Always finish the work you start, and let your ideas take on a life of their own.", zh: "完成你开始的工作，然后让你的想法拥有自己的生命。" },
    ],
  },
  "02": {
    slug: "thought-it-was-cool",
    name: "Tea",
    project: { en: "Quantum Purse", zh: "Quantum Purse" },
    title: {
      en: "At First, He Just Thought It Was Cool: Tea and Quantum Purse",
      zh: "一开始，只是觉得很酷：Tea 与 Quantum Purse",
    },
    quotes: [
      {
        en: "I assumed someone was building it already. I was surprised I ended up being the one to build it.",
        zh: "我以为已经有人在做了，没想到，最后做这件事的人居然是我。",
      },
      { en: "It's kind of cheating, but in an amazing way.", zh: "感觉有点像作弊，但又是一种非常精彩的作弊。" },
      {
        en: "You're using post-quantum cryptography without even realizing it today.",
        zh: "你今天可能已经在使用后量子密码学了，只是自己没有意识到。",
      },
    ],
  },
};
