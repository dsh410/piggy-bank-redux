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
2. The linter checks only the JavaScript and TypeScript files you staged.
3. If there is an error, the commit stops and you see what to fix.
4. Fix the problem, run git add again, and commit again.

## Handy commands

This command checks every file in the project.

```
npm run lint
```

This command checks the TypeScript labels. The commit hook does not run it, so run it yourself before you push. No output from the checker means everything is fine.

```
npm run typecheck
```

This command fixes the easy problems for you, like using const instead of let.

```
npm run lint:fix
```

## The rules we use

We use the Airbnb style guide. Airbnb is a company that shared its coding rules, and many teams copy them. The rules cover plain JavaScript, TypeScript, React, hooks, and accessibility. Accessibility means making the page work for everyone, including people who use screen readers.

The official Airbnb package only works with old versions of ESLint. So we use a package called eslint config airbnb extended. It has the same Airbnb rules, made to work with ESLint version 9.

## A few Airbnb rules you will see a lot

1. Use single quotes for strings, not double quotes.
2. End every line with a semicolon.
3. Put a comma after the last item in a list that spans many lines. This is called a trailing comma.
4. Pull props out by name at the top of a component. This is called destructuring.
5. Every button needs a type, like type equals button.
6. A file with only one export should use export default.

The fix command can handle the first three for you.

## Example of destructuring props

This component reads from props each time, so Airbnb will complain.

```
function PiggyBank(props: PiggyBankProps) {
  return <h1>{props.coins}</h1>;
}
```

This is the fixed version. The curly braces pull coins out of props by name.

```
function PiggyBank({ coins }: PiggyBankProps) {
  return <h1>{coins}</h1>;
}
```

## Our own rule: no if statements

This project does not allow if statements. Use a ternary instead. A ternary is a short way to pick one of two values. It reads like this: condition, question mark, value if true, colon, value if false.

This reducer code uses an if statement, so the linter will complain.

```
if (state.coins >= action.amount) {
  return { coins: state.coins - action.amount };
}
return state;
```

This is the fixed version, using a ternary.

```
return state.coins >= action.amount
  ? { coins: state.coins - action.amount }
  : state;
```

One thing to watch for. Airbnb does not allow a ternary inside another ternary. This is called a nested ternary. So when you need to pick from three or more choices, use a switch statement or an object lookup instead. A switch is what our reducers already use.

## Airbnb rules we turned off, and why

1. React in JSX scope is off. Newer React does not need you to import React at the top of every file.
2. Prop types is off. React 19 no longer checks prop types, so this rule does not help. TypeScript checks our props instead.
3. Default parameter last is off, only in the reducers folder. Classic Redux reducers always put state first, like state equals starting state, then action.

## One extra setting for our app

Connected components work with fast refresh. Fast refresh means the page updates without losing your data when you save.

## Skipping the check in an emergency

You can skip the hook by adding the no-verify flag to your commit. Only do this if you really must.

```
git commit --no-verify -m "your message"
```
