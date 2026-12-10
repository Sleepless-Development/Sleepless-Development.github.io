# Configuration (/docs/tasks/configuration)



Shared settings live in `config.lua` at the resource root. The file returns the table. Players can move the panel, scale it, and turn the guide sprite off. Those choices are stored on that client and do not change this file.

## Tracker [#tracker]

| Option         | Type                | Default | Description                                                                    |
| -------------- | ------------------- | ------- | ------------------------------------------------------------------------------ |
| `title`        | `string`            | `Tasks` | Header label                                                                   |
| `side`         | `'right' \| 'left'` | `right` | Starting edge. A saved position replaces this.                                 |
| `top`          | `number`            | `18`    | Starting distance from the top of the screen, in vh                            |
| `showDistance` | `boolean`           | `true`  | Meters beside the task title                                                   |
| `showComplete` | `boolean`           | `true`  | Finished objectives stay in the list                                           |
| `maxVisible`   | `number`            | `6`     | Tracked tasks kept on screen. The focused task is always included.             |
| `completeHold` | `number`            | `2500`  | How long a finished task stays when `removeOnComplete` is set, in milliseconds |

## Guide sprite [#guide-sprite]

`indicator.enabled` is the default until the player changes it from the tracker settings.

| Option         | Type                 | Default                   | Description                                                         |
| -------------- | -------------------- | ------------------------- | ------------------------------------------------------------------- |
| `enabled`      | `boolean`            | `true`                    | Draw the world guide sprite                                         |
| `mode`         | `'focused' \| 'all'` | `focused`                 | `focused` follows the selected task. `all` marks each tracked task. |
| `max`          | `number`             | `3`                       | Cap used when `mode` is `all`                                       |
| `style`        | `string`             | `guide`                   | File name in `web/indicators`, without `.css`                       |
| `scale`        | `number`             | `0.022`                   | On-screen height. Width is adjusted so the mark stays square.       |
| `colors`       | `table`              | white, then the UI accent | Main color, then accent. `nil` uses the UI accent.                  |
| `radiusX`      | `number`             | `0.42`                    | Horizontal ellipse radius in normalized screen space                |
| `radiusY`      | `number`             | `0.36`                    | Vertical ellipse radius in normalized screen space                  |
| `hideDistance` | `number`             | `4.0`                     | Hide the mark this close to the location, in meters                 |
| `fadeDistance` | `number`             | `12.0`                    | Meters over which the mark fades out as the player arrives          |
| `showDistance` | `boolean`            | `false`                   | Meters under the world mark. The tracker row has its own distance.  |

`guide` is the directional mark. The other files in `web/indicators` match the [sleepless\_interact styles](/docs/interact/configuration#distant-indicator). Set `style` to the file name without `.css`.

Off screen, the sprite rides an ellipse around the screen. On screen, it sits on the projected world point.

## Blips [#blips]

Used when a location sets `blip = true` or `area = true`.

| Option       | Type      | Default | Description                             |
| ------------ | --------- | ------- | --------------------------------------- |
| `sprite`     | `number`  | `1`     | Point blip sprite                       |
| `color`      | `number`  | `3`     | Point blip color                        |
| `scale`      | `number`  | `0.85`  | Point blip scale                        |
| `shortRange` | `boolean` | `false` | `false` keeps the blip on the pause map |
| `areaColor`  | `number`  | `3`     | Radius blip color                       |
| `areaAlpha`  | `number`  | `80`    | Radius blip alpha                       |
| `areaRadius` | `number`  | `40.0`  | Radius when a location does not set one |

## Focus [#focus]

The focus key gives the tracker a cursor so the player can collapse tasks, change the active task, open settings, and unlock the layout.

| Option        | Type              | Default                  | Description                                   |
| ------------- | ----------------- | ------------------------ | --------------------------------------------- |
| `key`         | `string \| false` | `GRAVE`                  | Default is `` ` ``. `false` disables the key. |
| `description` | `string`          | `Focus the task tracker` | Keybind description                           |

Escape leaves focus. The tracker does not take the cursor while the pause menu or another NUI is open.

## Player layout [#player-layout]

The panel starts locked, on the side from `config.tracker.side`.

The lock beside the cog unlocks it. Drag the title bar to move it, and drag the blue corner grip to scale the whole panel. Lock it again when it sits where you want it. The grip is hidden while the panel is locked.

The cog opens settings. There the player can turn the guide sprite off and reset the saved layout. `indicator.enabled` is the default until that choice is changed.

Position, scale, and the sprite choice are saved for that client and kept across restarts. The lock itself is not saved, so the panel starts locked again after a resource restart. Collapsing the whole list is saved separately.

In the browser preview those controls work without the focus key.

## Debug [#debug]

| Option         | Type      | Default | Description                                                |
| -------------- | --------- | ------- | ---------------------------------------------------------- |
| `debug`        | `boolean` | `false` | Register `tasks_demo`, `tasks_progress`, and `tasks_clear` |
| `versionCheck` | `boolean` | `true`  | Check GitHub for a newer release on start                  |

Leave `debug` false on a live server. Restart after you change it.

## UI accent [#ui-accent]

Set a shared accent in `server.cfg` before starting the resources:

```bash
setr sleepless:ui:primary "#31a4fc"
```

To override only this resource:

```bash
setr sleepless_tasks:ui:primary "#e87935"
```

Use a six-digit hex color. The resource convar overrides the shared convar. When neither is set, the tracker keeps its blue. An empty value inherits again. Invalid values fall back to the next valid setting. Restart the resource after changing a convar. Browser previews accept `?uiPrimary=%23e87935`.
