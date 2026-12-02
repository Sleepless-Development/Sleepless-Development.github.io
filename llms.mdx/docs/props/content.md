# Sleepless Props (/docs/props)





Persistent world props, streamed with sleepless\_grid. Other resources can register runtime props that despawn when they stop.

<ResourceLinks repo="https://github.com/Sleepless-Development/sleepless_props" />

<Callout type="info">
  Saved props and server-registered runtime props stream in the routing bucket they were given. Leave `bucket` out to use bucket 0, the global world. `/newprop` saves the bucket you are standing in.
</Callout>

## Features [#features]

* **Saved props** stored in `placed_props`, including the routing bucket, created on resource start
* **Grid streaming** so a client only spawns props in the cells it is streaming, and only for its current routing bucket
* **Admin editor** on `/newprop` for placing, moving, and deleting saved props. Placement uses your current routing bucket
* **Server runtime props** synced to players streaming that cell in the prop's routing bucket
* **Client runtime props** with spawn callbacks and interact options on that client. They follow that client across routing buckets

## Dependencies [#dependencies]

* [ox\_lib](https://github.com/communityox/ox_lib) (required)
* [oxmysql](https://github.com/communityox/oxmysql) (required)
* [sleepless\_grid](https://github.com/Sleepless-Development/sleepless_grid) (required)
* [object\_gizmo](https://github.com/DemiAutomatic/object_gizmo) (editor placement)
* [ox\_target](https://github.com/communityox/ox_target) or [sleepless\_interact](https://github.com/Sleepless-Development/sleepless_interact) (editor move and delete)

A framework bridge stores the creator id for Qbox, QBCore, ox\_core, or ESX. With no framework character id, the creator falls back to `license2`, then `license`, then a `player:` id for that server id.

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
    bucket = 'hotel_lobby',
})
```

`bucket` is a routing bucket id, or a name from [sleepless\_routing](/docs/routing). A number works on its own. A name needs `sleepless_routing` started and the name already registered. Leave it out for bucket 0. An unknown name returns nil. Each client in that bucket spawns a local object while it is streaming the prop's cell. Players in other buckets do not see it.

`/newprop` opens the editor for players allowed by `config.adminAce` (default `group.admin`). The prop is saved in your current routing bucket.
