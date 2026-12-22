# Agent Orange theme tokens

`agent_orange.tokens.json` is the shared palette contract for every port. `color` holds the established dark palette; `light` holds the approved light palette as ports gain light support. It keeps the base surface, foreground, orange focus, and semantic roles consistent while allowing a platform to express them through its native format.

| Role | Color | Use |
| --- | --- | --- |
| Base / surface | `#111111` / `#161616` | Resting workspace and raised UI |
| Focus | `#ff6b00` | Active state, cursor, current item, primary intent |
| Success | `#44c995` | Additions, success, valid state |
| Warning | `#e7b34a` | Search, attention, constants, warnings |
| Danger | `#d46a78` | Errors, removals, destructive state |
| Info | `#779ecb` | Functions, informational diagnostics |
| Member | `#c5a1e8` | Properties, fields, member access |
| Type | `#80d1ca` | Types, interfaces, type-like constructs |

Run `npm run themes:check` after changing a shared value. It verifies that the Alacritty, Warp, Neovim, ShadCN, Expo, and GitHub-installable ShadCN registry forms still contain their required shared values.

## Light palette

The light mode is warm-neutral rather than stark white: `#f8f7f5` workspace, `#ffffff` raised surfaces, and dark ink. `#ff6b00` remains the focus ring and brand signal. Small primary text and controls use `#a94200` so they remain legible on light surfaces.

## Light-soft palette

`light-soft` is the Neovim light editor palette. It keeps the warm paper, white surfaces, and `#ff6b00` focus fill from `light`. Comments use `#68625b`, the gutter uses `#7e7870`, keyword text uses `#a94200`, and strings, numbers, types, and errors use `#126442`, `#7a5100`, `#176d67`, and `#9f374a`. Cursor and search glyphs use `#111111` on the orange fill. Other ports stay on `light`.

## ChatGPT Desktop

The ChatGPT Desktop port covers Chat, Work, and Codex. Download the matching `agent_orange_*.txt` file, copy its complete single line, then open **Settings → Appearance** in ChatGPT Desktop and paste it into the Import control for the matching Light or Dark theme row.

The port uses Inter for the UI and JetBrains Mono for code. Install those local font families to reproduce its intended typography; otherwise ChatGPT Desktop uses its normal font fallback. The desktop app owns the `codex-theme-v1:` import format, so update this port if a future app release changes its importer.
