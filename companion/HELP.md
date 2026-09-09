## Resolume Arena / Avenue

Controls Resolume Arena and Avenue over OSC.

### Resolume setup

1. In Resolume open **Preferences > OSC**.
2. Enable **OSC Input** and note the **Input Port** (default `7000`).
3. Make sure the Companion machine can reach the Resolume machine on that UDP port.

### Configuration

- **Target IP / Hostname**: the machine running Resolume.
- **OSC Input Port**: must match the port in Resolume's OSC preferences (default `7000`).

### Actions

**Composition**

- Trigger Column
- Next / Previous Column (wraps at the configured last column)
- Clear All Layers
- Master Opacity
- Select Deck

**Layer**

- Trigger Clip
- Select Clip
- Clear
- Select
- Opacity
- Bypass on / off
- Solo on / off
- Next / Previous Column (wraps at the configured last column)

**Group**

- Trigger Column
- Next / Previous Column (wraps at the configured last column)

**Tempo**

- Tap
- Resync
- Set BPM

**Custom OSC Command** sends any OSC address with an integer, float, string or no value. Variables are supported in the path and value.

### Feedbacks and variables

This module only sends OSC, so it does not know what Resolume is actually playing. The feedbacks and variables below reflect the last column triggered **from Companion**:

- `$(resolume-arena:composition_column)` and the _Composition: Column is active_ feedback
- `$(resolume-arena:layer_N_column)` and the _Layer: Column is active_ feedback
- `$(resolume-arena:group_N_column)` and the _Group: Column is active_ feedback

Layer and group variables appear once that layer or group has been triggered.

### Presets

Ready-made buttons are available for composition columns 1-8, next/previous column, clear all, per-layer clear and next/previous clip for layers 1-4, tap tempo and resync.
