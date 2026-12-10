# Sleepless Tasks (/docs/tasks)





An on-screen task tracker for FiveM. Track several tasks at once, show counts and progress bars, and point the player at the current location.

<ResourceLinks repo="https://github.com/Sleepless-Development/sleepless_tasks" />

<TaskDemo />

## Features [#features]

* Collapsible tracker for more than one task
* Counts (`3/10`), meters, and progress bars
* Staged tasks that advance when their required objectives are done
* Optional point blips, radius blips, or both
* A guide sprite that rides an ellipse off screen and sits on the world point when it is visible
* The same indicator styles as [sleepless\_interact](/docs/interact/configuration#distant-indicator), plus `guide`
* Client tasks for local scripts, and server tasks replicated per player
* Optional long-term tasks saved per character in MySQL
* A locked panel the player can unlock, move, and scale

## Dependencies [#dependencies]

* [ox\_lib](https://github.com/communityox/ox_lib) (required)
* [oxmysql](https://github.com/communityox/oxmysql) (only for saved tasks)

## Installation [#installation]

<div className="fd-steps">
  <div className="fd-step">
    ### Download the Resource [#download-the-resource-step]

    Download a [release](https://github.com/Sleepless-Development/sleepless_tasks/releases). The zip includes the built tracker.

    From a git checkout, build the tracker before you start the resource:

    ```bash
    cd sleepless_tasks/web
    bun i
    bun run build
    ```

    `bun run start` opens a browser preview. The tracker is clickable there without the focus key.
  </div>

  <div className="fd-step">
    ### Add to Server [#add-to-server-step]

    Place the `sleepless_tasks` folder in your server's resources directory. Keep the folder name so `exports.sleepless_tasks` resolves.
  </div>

  <div className="fd-step">
    ### Configure Your Server [#configure-your-server-step]

    Add the following to your `server.cfg`, after `ox_lib`. Saved tasks also need `oxmysql` above this resource:

    ```bash
    ensure ox_lib
    ensure sleepless_tasks
    ```
  </div>
</div>

## Quick Start [#quick-start]

<div className="fd-steps">
  <div className="fd-step">
    ### Track a task on this client [#track-a-task-on-this-client-step]

    ```lua
    local id = exports.sleepless_tasks:add({
        title = 'Collect scrap',
        objectives = {
            { id = 'scrap', label = 'Scrap', required = 5 },
        },
        locations = {
            {
                coords = vec3(2390.0, 3052.0, 48.0),
                objective = 'scrap',
                blip = true,
            },
        },
    })

    exports.sleepless_tasks:addProgress(id, 'scrap', 1)
    ```
  </div>

  <div className="fd-step">
    ### Give the same task to one player [#give-the-same-task-to-one-player-step]

    ```lua
    exports.sleepless_tasks:add(source, {
        id = 'scrap',
        title = 'Collect scrap',
        objectives = {
            { id = 'scrap', label = 'Scrap', required = 5 },
        },
    })
    ```

    Server calls take a player id, a list of ids, or `-1` first. `-1` is everyone online at that moment.

    <Callout type="info">
      The [task model](/docs/tasks/tasks) covers objectives, stages, and locations. [Configuration](/docs/tasks/configuration) covers the panel, the guide sprite, and blip defaults. [Client exports](/docs/tasks/exports/Client) and [server exports](/docs/tasks/exports/Server) are the API. [Events](/docs/tasks/events) fire on the client when a task changes.
    </Callout>
  </div>
</div>
