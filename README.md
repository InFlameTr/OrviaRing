[![Orvia Ring](docs/img/banner.png)](https://inflametr.github.io/OrviaRing/)

<p align="center">
  <strong><a href="https://inflametr.github.io/OrviaRing/">Interactive demo</a></strong> &nbsp; · &nbsp;
  <a href="README.tr.md">Türkçe</a> &nbsp; · &nbsp;
  <a href="PRIVACY.md">Privacy & permissions</a> &nbsp; · &nbsp;
  <a href="https://github.com/InFlameTr/OrviaRing/issues/new/choose">Feedback</a>
</p>

# Orvia Ring

**A radial shortcut menu for Mac and Windows**

Hold Option + Space on Mac or Ctrl + Alt + Space on Windows. Point to a shortcut and release Space to run it. Tap for click mode. Escape cancels.

[Mac user guide](#install) · [Nine designs](#looks) · [Troubleshooting](#help)

## macOS · Download

| Platform | Requirements | Availability |
| --- | --- | --- |
| macOS | Apple Silicon · macOS 14+ | **[Download Beta 2](https://github.com/InFlameTr/OrviaRing/releases/download/v1.9.1-beta.2/OrviaRing-1.9.1-Beta2-37-arm64.dmg)** · 2.87 MB |

[1.9.1 Beta 2 (37) · Release notes](https://github.com/InFlameTr/OrviaRing/releases/tag/v1.9.1-beta.2) · [SHA-256](https://github.com/InFlameTr/OrviaRing/releases/download/v1.9.1-beta.2/OrviaRing-1.9.1-Beta2-37-arm64.dmg.sha256)

> [!IMPORTANT]
> Orvia Ring is in development. This beta uses an ad hoc signature. Apple has not verified the developer or notarized the app, so macOS may block the first launch. [First launch help](#launch)

## Windows · 2.0 Developer Preview 5

Windows 10 22H2 / Windows 11 · [Release notes](https://github.com/InFlameTr/OrviaRing/releases/tag/windows-v2.0-preview.5)

> Unsigned developer preview. Testing on a Windows device is pending. Keep Windows security protections enabled.

| Windows | Processor | Download for Windows |
| --- | --- | --- |
| Windows x64 | Intel or AMD | **[Download x64 · ZIP](https://github.com/InFlameTr/OrviaRing/releases/download/windows-v2.0-preview.5/OrviaRing-Windows-2.0-Preview5-x64.zip)** · 1.36 MB · [SHA-256](https://github.com/InFlameTr/OrviaRing/releases/download/windows-v2.0-preview.5/OrviaRing-Windows-2.0-Preview5-x64.zip.sha256) |
| Windows ARM64 | Windows on Arm | **[Download ARM64 · ZIP](https://github.com/InFlameTr/OrviaRing/releases/download/windows-v2.0-preview.5/OrviaRing-Windows-2.0-Preview5-ARM64.zip)** · 1.21 MB · [SHA-256](https://github.com/InFlameTr/OrviaRing/releases/download/windows-v2.0-preview.5/OrviaRing-Windows-2.0-Preview5-ARM64.zip.sha256) |

Extract the ZIP and run `Check.cmd`. If both tests pass, open `OrviaRing.exe`. Press Ctrl + Alt + Space to open the ring.

## Mac user guide

**First time here?** Open Settings → Quick Setup → Practice without running actions. Drag from the center toward an icon. Once you can select the intended position, try the real ring.

[Install](#install) · [Controls](#controls) · [Shortcuts](#slots) · [Sub-rings](#groups) · [Workspaces](#spaces) · [Profiles](#profiles) · [Design gallery](#looks) · [Animations](#motion) · [Backup](#backup) · [Troubleshooting](#help)

<a id="install"></a>
### 1. Install or update

1. Use an Apple Silicon Mac running macOS 14 or later. Intel Macs are unsupported. Before upgrading, choose **Backup → Export settings** and quit the older copy from the menu bar.
2. Download the Mac DMG above. To verify it, type `shasum -a 256` followed by a space in Terminal, drag the DMG onto the window and press Return. Compare the output with the linked SHA-256 file.
3. Open the DMG, drag Orvia Ring to Applications, eject the image and start the installed copy. Keep only one copy running to avoid shortcut conflicts.
4. The ring icon in the menu bar offers **Open ring**, **Settings** and **Quit**. Check About for version 1.9.1 Beta 2. See [first launch help](#launch) if macOS displays a warning.

**Simple** shows Quick Setup, Shortcuts, Controls, Appearance, Backup and About. **Advanced** adds Profiles, Workspaces, custom icons, fine-grained appearance and startup controls. Switching views keeps your layout. Search works in English and Turkish across both views. Try `mouse`, `glide`, `colors` or an app name. Opening an action result suggests an assignment. Check the position and choose **Assign to this position** to apply it.

<a id="controls"></a>
### 2. Open the ring and select

| Goal | How |
| --- | --- |
| Fast selection | Hold Option + Space, point toward a shortcut and release Space. |
| Click mode | Tap and release, then click an icon. Near screen edges the ring may move inward and switch to click mode. |
| Cancel | Press Escape. While holding, move back to the center before releasing. |
| Right Option | Enabled on fresh installations. Once authorized, press the right ⌥ key alone. Left Option alone does not open the ring. Existing preferences are preserved. |
| Different keys | Use Controls → Open menu or Record shortcut. Include ⌃, ⌥ or ⌘. Escape cancels recording. |
| Mouse | In Quick Setup choose Middle, Side 1, Side 2 or Off. |

**If a side button does not work**, choose Detect mouse button. With the pointer over Settings, press and release the button within eight seconds. Check the detected name and choose **Assign**. This replaces the button’s usual function. Left and right clicks stay unchanged. A mouse utility may send Back, Forward or a keyboard command instead of the physical button. Check its mapping if detection times out.

Under Advanced → Controls, the dashed circle marks selection distance for held gestures (5–100 pt, default 28). Try 14 pt for shorter movement. Center gap sets the inner click boundary (16–52%). Diameter changes the ring size. Dragging inside the practice view runs no actions.

<a id="slots"></a>
### 3. Create shortcuts and explore actions

**Example** Select Shortcuts → an empty position → Action → Website. Name it “Docs” and enter a full HTTPS URL. Open the ring and select that direction. Use **Choose** for an application, file or folder.

- **+ / −** change the count from 4 to 12. Reducing the count hides trailing positions. Increase it to recover them. Click an icon to edit it, drag between two positions in Shortcuts to swap them, or use the rotation arrows. Dragging in Appearance previews selection without reordering.
- Choose Empty to clear an assignment. Replacing a populated group can remove hidden children too. Review the confirmation carefully.

| Action group | Available actions |
| --- | --- |
| Open | Start an application, visit a website, or open a file or folder with its default app. Advanced mode offers a fallback URL for an unavailable application. |
| Screen capture | Take a screenshot, capture a selection, copy the screen to the clipboard or open the macOS screenshot and recording tools. |
| Sound | Raise, lower or toggle mute. |
| Keyboard | Copy, Paste, Undo or send a recorded shortcut to the active app. Use a different combination from the ring trigger. |
| Windows | Place left or right, use quarters, thirds or two-thirds, center, maximize, minimize, move to the next display, restore a frame or show the desktop. |
| System | Open System Settings or Trash, or lock the screen. |
| Sub-ring and workspace | Pick one action from a group or launch several targets together. |

**Window behavior:** Center preserves size. Next display fits oversized windows into the usable area. Restore previous frame holds one step per window for the last 16 windows moved this session. Minimize creates no restore point. Full screen and application-specific minimum sizes can limit placement.

**Custom icons:** In Advanced → Shortcuts select a position. Pick a symbol or import a PNG or SVG up to 2 MB. Fetch favicon requests an icon from the selected HTTPS site. Automatic tone follows background contrast for symbols and preserves original artwork colors. Light and Dark apply per position. Reset removes the custom image.

<a id="groups"></a>
### 4. Sub-rings

Choose Shortcuts → Action → **Sub-ring**. Converting a filled position moves its old shortcut into the first child. Use **Add action** in an empty row and set its target below. Choose Main ring to edit the group name, icon and accent. Each group holds 4–12 positions and cannot contain another sub-ring.

Select the group on the ring to enter click mode. Click one action, use the center arrow to go back or press Escape to cancel. An empty position closes the ring without an action. Edit a workspace inside a group from Shortcuts.

<a id="spaces"></a>
### 5. Workspaces

Choose Advanced → **Workspaces → New workspace**, name it and pick a position. A suggested free position may be hidden. Expanding the ring also reveals any intervening shortcuts.

- **Open only:** Add up to eight apps, files, folders or HTTP(S) links. Use arrows to order requests. These targets keep their own window positions.
- **Arrange windows:** Add up to 12 distinct applications or capture the main display layout. Capture stores window bounds and app identifiers and names, without screenshots or window titles. One visible window is used per app. A placement preset replaces that app’s captured rectangle.
- **Combine both:** Put a browser on the left, notes on the right and open your project folder. Save and choose Run. Arranged layouts require Accessibility. macOS determines when each launch completes.

Orvia reuses running apps, opens missing ones and waits up to eight seconds in total for suitable windows. Successful placements remain if another app fails. Exit full screen and open a normal document window if needed. Edit, duplicate, run or delete from the list. Deleting clears the linked ring position.

<a id="profiles"></a>
### 6. Profiles and application rules

In Advanced → **Profiles**, start with eight empty positions or duplicate the active ring including hidden positions. Rename, reorder and select a profile at launch. The last profile cannot be removed. Switch using the menu bar or sidebar.

Turn on **Switch profiles automatically**, add an application and choose its profile. Try linking a graphics editor to a Design profile, then switch away and back. Unlisted apps keep the current profile. A manual choice lasts until the next app change. If you enable restoration on quit, quit the app with ⌘Q. Closing a window alone is insufficient.

Switching cancels an open selection and leaves apps and windows in place. Triggers are shared. Turning automatic switching off keeps rules. Deleting a profile removes its rules.

<a id="looks"></a>
### 7. Nine designs and saved themes

Choose Appearance → Design. Click a preview below to try it in your browser. **Classic** is the default.

Classic | Minimal | Floating
:---: | :---: | :---:
[![Classic](docs/img/v3/Classic-0.webp)](https://inflametr.github.io/OrviaRing/?style=Classic) | [![Minimal](docs/img/v3/Minimal-0.webp)](https://inflametr.github.io/OrviaRing/?style=Minimal) | [![Floating](docs/img/v3/Floating-0.webp)](https://inflametr.github.io/OrviaRing/?style=Floating)

Outline | Glass | Classic Pro
:---: | :---: | :---:
[![Outline](docs/img/v3/Outline-0.webp)](https://inflametr.github.io/OrviaRing/?style=Outline) | [![Glass](docs/img/v3/Glass-0.webp)](https://inflametr.github.io/OrviaRing/?style=Glass) | [![Classic Pro](docs/img/v3/ClassicPro-0.webp)](https://inflametr.github.io/OrviaRing/?style=Classic%20Pro)

Orbit | Titanium | Halo
:---: | :---: | :---:
[![Orbit](docs/img/v3/Orbit-0.webp)](https://inflametr.github.io/OrviaRing/?style=Orbit) | [![Titanium](docs/img/v3/Titanium-0.webp)](https://inflametr.github.io/OrviaRing/?style=Titanium) | [![Halo](docs/img/v3/Halo-0.webp)](https://inflametr.github.io/OrviaRing/?style=Halo)

In Advanced mode, disable **Use shared appearance** to adjust only the active profile. Switching back keeps its personal look for later. The profile accent remains independent.

- **Colors:** Set accent, selection, background, center and opacity. Use the system picker or a six-digit HEX value. The reset arrow removes an override.
- **Size and shape:** Set diameter, center gap and icon size.
- **Effects and sub-rings:** Choose the design default, Fill, Border, Arc, Icon, Magnetic, Animated magnetic, Glide, Focus or None. Toggle group indicators and the center name independently.
- **Saved themes:** Store up to 32 looks. Save before exporting. Import a theme, select it and choose Apply. Theme files do not include shortcuts or profiles.

<a id="motion"></a>
### 8. Animations

Choose a preset in Appearance → Animations. Switch to Advanced to adjust individual timings and transitions.

| Preset | Opening | Closing | Selection | Sub-ring |
| --- | --- | --- | --- | --- |
| Performance | Instant | Instant | Arc | Instant |
| Balanced | Bloom · 120 ms | Dissolve · 80 ms | Magnetic | Crossfade |
| Expressive | Spring · 180 ms | Collapse · 100 ms | Glide | Zoom in and out |

Opening options are **Instant, Fade, Bloom, Spring, Burst, Cascade and Orbit**. Burst sends icons outward, Cascade reveals them clockwise and Orbit gently rotates the ring. Close with Instant, Fade out, Collapse or Dissolve. Set each duration between 0 and 250 ms. Zero skips that motion.

Sub-rings can follow the opening, switch instantly, crossfade or zoom. The two preview buttons demonstrate motion without invoking shortcuts. macOS Reduce Motion suppresses animations. Screenshot actions hide the ring immediately.

<a id="backup"></a>
### 9. Backups, startup and privacy

**Backup → Export settings** saves all profiles, hidden slots, icons, rules, paths, controls and appearance in JSON. Keep this file private. It contains references to apps and documents, not copies. Recheck paths and permissions on a different Mac.

**Import settings** replaces all profiles after confirmation. A legacy single-ring file creates one Personal profile. Restore defaults replaces all layouts. Orvia backs up the current configuration before either operation. Choose Show previous backup in Finder to locate it. Keep a separate export before downgrading because older versions can discard newer settings.

Manage Open at login and Hide menu bar icon in Advanced → Controls. If the icon is hidden, reopen Orvia Ring from Finder to access Settings. Login registration and macOS permissions stay on the Mac. [Privacy and permissions](PRIVACY.md)

<a id="help"></a>
### 10. Troubleshooting

| Symptom | Check |
| --- | --- |
| Right Option is enabled but inactive | Check Quick Setup, allow Input Monitoring if needed and choose Retry. Quit and reopen if necessary. |
| Mouse, keyboard or window commands fail | Check the installed copy in System Settings → Privacy & Security → Accessibility. |
| Shortcut unavailable | Quit duplicate copies and pick an unused combination in Controls. |
| Missing positions | Check the active profile and increase the position count to reveal hidden slots. |
| No motion | Check Reduce Motion, Performance, Instant and duration settings. |
| Missing control | Switch to Advanced or search by name. |

<a id="launch"></a>
## Mac · First launch help

If you trust the download and the warning concerns an unidentified developer or missing verification, try opening the app once. Then go to **System Settings → Privacy & Security → Open Anyway** if available. Confirm only for Orvia Ring.

> [!WARNING]
> If macOS reports malware or a damaged app, stop. Leave system protections enabled. [Apple security guide](https://support.apple.com/en-us/102445)


## Help us test

Include your processor, operating system version, what you tried and any warning text. Keep backups and personal paths private.

[Report a bug](https://github.com/InFlameTr/OrviaRing/issues/new?template=bug.md) · [Suggest a feature](https://github.com/InFlameTr/OrviaRing/issues/new?template=idea.md)
