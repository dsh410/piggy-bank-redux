# Linting and Pre-Commit Checks

## What these words mean

1. A linter is a robot that reads your code and points out mistakes, like a spell checker for code. Our linter is called ESLint.
2. A commit is a saved snapshot of your code in Git.
3. A pre-commit hook is a small script that runs right before Git saves a commit. If it finds a problem, the commit is stopped.
4. Husky is the tool that sets up the pre-commit hook for you.
5. Lint-staged is a tool that lints only the files you are about to commit, so it stays fast.

## First-time setup

After you pull this change, run this command once. It installs the new tools and turns on the hook.

```
npm install
```

That is it. The hook is now on.

## What happens when you commit

1. You run git commit like normal.
2. The linter checks only the JavaScript files you staged.
3. If there is an error, the commit stops and you see what to fix.
4. Fix the problem, run git add again, and commit again.

## Handy commands

This command checks every file in the project.

```
npm run lint
```

This command fixes the easy problems for you, like using const instead of let.

```
npm run lint:fix
```

## The rules we added

1. No unused variables. This catches typos and leftover code.
2. Use triple equals instead of double equals. Double equals can give surprising answers.
3. Use const when a value never changes, and never use var.
4. A console dot log line is a warning, not an error. It will not block your commit.
5. When an import names more than one thing, each name goes on its own line. Code is indented with two spaces. The fix command below can do both for you.
6. Connected components work with fast refresh. Fast refresh means the page updates without losing your data when you save.

## Example of the import rule

This import names two things on one line, so the linter will complain.

```
import { addCoins, spendCoins } from "../actions";
```

This is the fixed version, with each name on its own line.

```
import {
  addCoins,
  spendCoins
} from "../actions";
```

An import with only one name can stay on one line.

## Extra rules for reducers

A reducer is the Redux rule book that decides the new state. Files in the source reducers folder get two extra rules.

1. Every switch needs a default case. The default case returns the old state, so unknown actions do not break anything.
2. Never change state or action directly. Always return a new object. This is the number one Redux rule.

## Skipping the check in an emergency

You can skip the hook by adding the no-verify flag to your commit. Only do this if you really must.

```
git commit --no-verify -m "your message"
```
