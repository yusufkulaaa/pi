# Boolean truth table classification

In Pi, `/binate` classifies each variable of a two- or three-variable Boolean function from its truth table. It runs locally without calling a model.

From the repository root, load the example in interactive Pi:

```sh
pi -e ./packages/coding-agent/examples/extensions/binate/index.ts
```

Enter the output bits in binary input order. For two variables, use `00`, `01`, `10`, `11`. For three variables, use `000` through `111`. The variables are `x`, `y`, then `z`, from left to right.

| Command | Function | Result |
| --- | --- | --- |
| `/binate 0110` | XOR | Both variables are binate |
| `/binate 0001` | AND | Both variables are positive unate |
| `/binate 1100` | NOT x | `x` is negative unate and `y` is independent |
| `/binate 0000` | Constant zero | Both variables are independent |
| `/binate 010` | Incomplete table | Usage error |

For each variable, the command pairs rows that differ only in that variable. If changing it from 0 to 1 raises the output in one pair and lowers it in another, the variable is binate. If the output changes in only one direction, the variable is positive or negative unate. If the output stays the same in every pair, the variable is independent.

Run the command tests from the repository root using Node.js 24 or later:

```sh
node --test ./packages/coding-agent/examples/extensions/binate/binate.test.mjs
```

The tests exercise command registration, output, and input validation using a small stand-in for Pi's notification interface.
