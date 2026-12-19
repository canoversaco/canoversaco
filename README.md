# Hi, I’m Can Emre

**Full-stack developer in Germany · Founder of CEA IT-Services**

I started writing Lua scripts when I was nine. These days I build web apps with React and Node.js, connect APIs, and automate repetitive work with Python.

I’m particularly interested in bugs that are hard to reproduce. A good example is a search box that shows the right results for a moment, then quietly replaces them with the wrong ones.

## Code sample · When the slower request wins

Type `es`, then `essen`. The results for `essen` appear first. A moment later, the older request finishes and Espoo shows up alongside Essen.

This small JavaScript demo gives each input change a sequence number. Only the latest request can update the results or display an error. Clearing the field also advances the sequence, so a late response can’t fill it back in.

[Read the implementation](https://github.com/canoversaco/canoversaco/blob/main/examples/search/search.mjs) · [See the five regression tests](https://github.com/canoversaco/canoversaco/blob/main/examples/search/search.test.mjs)

<details>
<summary>Run the demo tests locally with Node.js 22 or newer</summary>

```sh
git clone https://github.com/canoversaco/canoversaco.git
cd canoversaco
node --test examples/search/search.test.mjs
```

The tests control the order in which requests finish. They run offline with no dependencies to install.

</details>

## Freelance work

I’m available for remote projects worldwide, especially bug fixes in existing React and Node.js apps, API integrations, and AI-assisted workflow automation. If you have a bug in mind, a short description of what you expected and what happened instead is a great starting point.
