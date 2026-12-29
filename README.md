# cspell-dicts-roblox

Various [cspell](https://github.com/streetsidesoftware/cspell) dictionaries.
Each dictionary is its own package. See `README.md` in each directory.

<!--- @@inject: dictionaries.md --->

## All Dictionaries

<!--- Use `pnpm build:readme` to generate this table --->

| package                                                | dictionary ID | name      | description                                  |
| ------------------------------------------------------ | ------------- | --------- | -------------------------------------------- |
| [@isentinel/dict-rbxts](./dictionaries/rbxts#readme)   | rbxts         | roblox-ts | Roblox-TS dictionary for CSpell.             |
| [@isentinel/dict-roblox](./dictionaries/roblox#readme) | roblox        | roblox    | Roblox dictionary for CSpell.                |
| [@isentinel/dict-wally](./dictionaries/wally#readme)   | wally         | wally     | Wally package manager dictionary for CSpell. |

<!--- @@inject-end: dictionaries.md --->

## How to create a new dictionary

Please fork this repository to add new dictionaries.

## Development

Run `mise install`, then `pnpm install`. The second command also installs a
pre-commit hook, which runs ESLint on the staged files.

## Acknowledgements

> Thanks to
> [streetsidesoftware/cspell-dicts](https://github.com/streetsidesoftware/cspell-dicts/)
> for the template for this repository.
