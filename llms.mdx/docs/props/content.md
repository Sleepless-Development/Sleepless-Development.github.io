# Sleepless Props (/docs/props)





Persistent world props, streamed with sleepless\_grid. Other resources can register runtime props that despawn when they stop.

<ResourceLinks repo="https://github.com/Sleepless-Development/sleepless_props" />

<Callout type="info">
  Saved props and server-registered runtime props stream in routing bucket 0, the global world.
</Callout>

## Features [#features]

* **Saved props** stored in `placed_props`, created on resource start
* **Grid streaming** so a client only spawns props in the cells it is streaming
* **Admin editor** on `/newprop` for placing, moving, and deleting saved props
* **Server runtime props** synced to players streaming that cell in routing bucket 0
* **Client runtime props** with spawn callbacks and interact options on that client, in the routing bucket that client is streaming

## Dependencies [#dependencies]

* [ox\_lib](https://github.com/communityox/ox_lib) (required)
* [oxmysql](https://github.com/communityox/oxmysql) (required)
* [sleepless\_grid](https://github.com/Sleepless-Development/sleepless_grid) (required)
* [object\_gizmo](https://github.com/DemiAutomatic/object_gizmo) (editor placement)
* [ox\_target](https://github.com/communityox/ox_target) or [sleepless\_interact](https://github.com/Sleepless-Development/sleepless_interact) (editor move and delete)

A framework bridge stores the creator id for Qbox, QBCore, ox\_core, or ESX. Qbox is preferred when more than one is started, then QBCore, ox\_core, and ESX. With no framework character id, the creator falls back to `license2`, then `license`, then a `player:` id for that server id.

## Installation [#installation]

<div className="fd-steps">
  <div className="fd-step">
    ### Download the Resource [#download-the-resource-step]

    Download [sleepless\_props](https://github.com/Sleepless-Development/sleepless_props) from GitHub.
  </div>

  <div className="fd-step">
    ### Add to Server [#add-to-server-step]

    Place the `sleepless_props` folder in your server's resources directory. Keep the folder name so `exports.sleepless_props` resolves.
  </div>

  <div className="fd-step">
    ### Configure Your Server [#configure-your-server-step]

    Add the following to your `server.cfg`, after the resources it calls:

    ```bash
    ensure ox_lib
    ensure oxmysql
    ensure sleepless_grid
    ensure object_gizmo
    ensure sleepless_interact
    ensure sleepless_props
    ```
  </div>
</div>

## Quick Start [#quick-start]

Place a synced prop from the server. The invoking resource owns it.

```lua
local id = exports.sleepless_props:register({
    model = 'prop_box_wood02a_pu',
    pos = vec3(0.0, 0.0, 72.0),
    rot = vec3(0.0, 0.0, 0.0),
})
```

`/newprop` opens the editor for players allowed by `config.adminAce` (default `group.admin`).
