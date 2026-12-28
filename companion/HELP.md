## Resolume Arena

This module is for controlling Resolume Arena.

### Configuration

- Type in the IP address of the device.
- Type in the port of the device (default is 7000).
- Set the Lights Layer if you use the ready-made Lights buttons (see below).

### Available Actions

- Start Clip
- Start Column
- Clear Layer
- Clear All Layers
- Group Next Column
- Group Previous Column
- Composition Next Column
- Composition Previous Column
- Layer Next Column
- Layer Previous Column
- Light Brightness
- Light Blackout
- Light Restore
- Light Strobe Start
- Light Strobe Stop
- Custom OSC Command

### Lights

For lights that Resolume drives over DMX from a layer of their own. The light actions change that layer's opacity.

1. In Resolume, turn on OSC input and put your lights on their own layer.
2. Set **Lights Layer** in this connection's settings to that layer. **Do this before adding the buttons**: buttons you have already added keep their old layer.
3. Put colour clips in columns 1 to 8 of that layer: red, orange, yellow, green, cyan, blue, purple, white.
4. Add buttons from the **Lights** preset category.

- Blackout stops the strobe and keeps the lights dark until Restore, even if you change the brightness.
- Restore returns to the last brightness set from Companion. Changes made in Resolume itself are not seen.
- Strobe is limited to 4 flashes per second, because faster flashing can trigger seizures. Even at this rate, warn your audience.
