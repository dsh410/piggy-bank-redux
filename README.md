# Piggy Bank

Piggy Bank is a small React app for saving coins and spending them on a wish list. I built it to understand classic Redux and Redux Saga properly, one piece at a time.

This is a learning project. I built it through step by step lessons, with help from AI.

[Try the live app](https://piggy-bank-redux.netlify.app), or [see my portfolio](https://demetriselmer.com/projects/).

![The Piggy Bank app, showing 7 coins and a wish list with a bike and a video game.](docs/screenshot.png)

## What the app does

1. You can add coins, spend coins, or break the bank to go back to zero.
2. You can add wishes to a list, remove them, or clear the whole list.
3. You can buy a wish for 5 coins. If you do not have enough coins, nothing happens and the wish stays on the list.
4. You can add a coin slowly, which waits one second first.
5. You can save to a pretend bank. It takes two seconds and fails about half the time on purpose, so the app has to handle both loading and errors.

## What I used

- React 19, with Vite to run and build the app.
- TypeScript in strict mode, for the app and its tests.
- Classic Redux and React Redux, without Redux Toolkit.
- Redux Saga for work that takes time.
- Jest and React Testing Library for tests.
- ESLint with the Airbnb style guide, plus Husky and lint-staged to check code before each commit.

## What I learned

### Redux basics

Every change starts as an action, which is a plain object that says what happened. A reducer takes the current state and the action, and returns the new state without changing the old one. The app has two reducers, one for the bank and one for the wish list, joined with combineReducers.

One action can matter to both. Buying a wish lowers the coins in one reducer and removes the item in the other.

See [the actions](src/actions.ts), [the bank reducer](src/reducers/bankReducer.ts), and [the wish list reducer](src/reducers/wishListReducer.ts).

### Connecting React to Redux

I used connect, with mapStateToProps to read data and mapDispatchToProps to send actions. The components only receive props, so they do not need to know about Redux.

See [the PiggyBank component](src/components/PiggyBank.tsx).

### Writing my own middleware

Middleware sits between sending an action and the reducers receiving it. I wrote one called buyGuard. It stops a purchase before it reaches either reducer when there are not enough coins. Without it, the wish list would remove an item that was never paid for.

See [the buy guard](src/buyGuard.ts).

### Handling slow work with Redux Saga

Reducers must be instant, so waiting belongs somewhere else. My sagas handle the delay and the save. The save uses three actions: request, success, and failure. These control the saving message and the error message.

I also learned when to use two different helpers. The slow coin uses takeEvery, because every click should count. Saving uses takeLatest, because only the newest save matters.

See [the sagas](src/sagas.ts).

### Selectors

Selectors are small functions that read one thing from the state. The rest of the app does not need to know how the state is arranged.

See [the selectors](src/selectors.ts).

### TypeScript

I started this app in JavaScript, then moved it to TypeScript. The state, the actions, and the component props all have types.

All the actions share one type, called PiggyAction. When a reducer checks which action it received, TypeScript knows which details that action carries. The whole state has a type too, called RootState, which the selectors and components use.

See [the action types](src/actions.ts) and [the RootState type](src/selectors.ts).

### Testing

The project has 10 tests. They cover these parts of the app.

1. The [selector tests](src/selectors.test.ts) check that the right value is read from the state.
2. The [action creator tests](src/actions.test.ts) check that each action has the right type and details.
3. The reducer tests, for [the bank](src/reducers/bankReducer.test.ts) and [the wish list](src/reducers/wishListReducer.test.ts), check the new state after an action. One checks that you cannot spend coins you do not have.
4. The [saga tests](src/sagas.test.ts) go through a saga one step at a time, without really waiting. One pretends the bank is closed and checks that the failure action is sent.
5. The [component test](src/components/PiggyBank.test.tsx) shows the piggy bank with the real store, clicks a button, and checks that the coin count on the page goes up.

## How to run it

You need Node.js version 22.22.1 or newer.

These commands download the project, install what it needs, and start it.

```
git clone https://github.com/dsh410/piggy-bank-redux.git
cd piggy-bank-redux
npm install
npm run dev
```

Then open the address shown in the terminal.

This command runs the tests.

```
npm test
```

This command checks the types.

```
npm run typecheck
```

This command checks the code style.

```
npm run lint
```

If you have the Redux DevTools browser extension, you can use it to watch each action and how the state changes.
