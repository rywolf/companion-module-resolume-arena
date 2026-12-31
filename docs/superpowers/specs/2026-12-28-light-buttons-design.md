# Light buttons

**Why:** run lights live from Companion buttons, alongside the visuals. Assumes the lights are
driven by Resolume (DMX output) from a layer of their own, where each look is a clip.

**Goals:** switch looks, set brightness, blackout/restore, strobe, and a ready-made "Lights" preset set.

**Non-goals:** talking to lights that Resolume does not drive; showing Resolume's state on buttons
(the module only sends).

**Behaviour**

- Looks use the existing Start Clip action.
- Everything else sets the layer's opacity (`/composition/layers/N/video/opacity`, float 0-1).
- Blackout stops any strobe and wins: brightness changes are remembered but stay dark until Restore,
  and a strobe cannot start.
- Restore returns to the last brightness set from Companion (100% if none) and stops any strobe.
- Strobe is capped at 4 flashes per second because faster flashing can trigger seizures.
  Stopping it, changing the config or removing the connection leaves the layer steady, not dark.
- The lights layer is a connection setting, used to fill in the presets.

**Approaches**

- Extend this module (chosen): works with the existing connection and buttons.
- Layer bypass for blackout: rejected, its OSC address could not be confirmed.
- Talk to DMX or smart lights directly: rejected, belongs in a different module.
