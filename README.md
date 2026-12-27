# Lofi Practice Room

A 12-week course tracker for composing lofi and video game music in Ableton Live 12 with a Launchkey 37.

- **This week**: tick off lessons, submit the week's assignment, write notes, jump to any week
- **Curriculum**: all 3 phases at a glance with progress
- **Practice**: 15-minute warm-up timer, practice log, weekly goal, 12-week heat map, backup and restore
- **On the go**: phone practice with no gear. Ear training, theory quizzes, note reading, rhythm tapping, sax fingerings, flashcards, guided listening, an idea notebook, and the course lessons you can do anywhere. Works offline after the first visit (`sw.js`)
- **Keyboard**: on-screen 37-key keyboard that shows scales and chords, plus live Launchkey input over Web MIDI (Chrome or Edge)

- **Lofi lab**: song structure, finding sounds and effects in Live Intro, seven playable chord progressions with sample melodies (download as .mid), three song recipes and a build checklist
- **Game audio**: loop and stem rules, a loop length calculator, exporting from Live, Unity import settings and a starter crossfade script

- **Step-by-step lessons**: every task in the 12 weeks has a collapsible how-to with numbered steps, an example, and diagrams, animated piano rolls and Hear it buttons where they help

- **Launchkey**: Launchkey 37 MK4 basics. Setup in Live, what every control does, Shift shortcuts, encoder and pad modes, transport buttons, Scale/Chord/Arp features, everyday workflows and practice drills
- **Winds**: make sax, flute and trumpet parts sound real on a keyboard or in the piano roll. Stiff vs expressive demos, MIDI with expression, mod wheel and pitch bend, eight rules, setup in Live, instrument cards and a practice checklist
- **EWI + SWAM**: Akai EWI USB setup over Web MIDI (sax fingering, key delay, breath and bite), live meters, a sax fingering chart, a note trainer, SWAM install and mapping in Live, a four-week plan and fixes. The setting messages follow the open-source [ewi-usb-config-cli](https://github.com/SpotlightKid/ewi-usb-config-cli)
- **Bonus**: a Standard-edition test drive. Nine devices to try on your own loop, a rating for each, and a verdict on whether upgrading is worth it

## No keyboard yet?

The course starts in no-keyboard mode. Week 1-7 lessons that need a MIDI keyboard use Live's Computer MIDI Keyboard (press M), the piano roll, Live's Scale and Chord devices and the on-screen keyboard here instead. Theory, drums, mixing, effects and Unity weeks are unchanged. Tick **I have my Launchkey** at the top when it arrives to switch to the original lessons. Your progress is kept either way.

## Assignments

Every week ends with an assignment you can submit and play back in the browser:

- **Keyboard recorder** (weeks 1, 3, 7): record with a metronome from your Launchkey, the on-screen keys or your computer keyboard, play it back, and download a `.mid` to drag into Live
- **Drum sequencer** (week 2): 16-step kick, snare and hi-hat with a swing slider, plus `.mid` export
- **Audio uploads with player** (weeks 4, 5, 6, 8, 10 to 12), screenshots, and text answers
- **Loop test** (weeks 4, 10): plays your loop on repeat and checks it is a whole number of bars with a smooth seam
- **Stem mixer** (weeks 11, 12): plays calm, active and intense stems in sync with an intensity slider

Progress is saved in your browser (localStorage), and uploaded audio and screenshots in IndexedDB. Use **Export backup** on the Practice tab to keep a copy.

**Sync** (Practice tab) keeps devices in step through a secret gist in your GitHub account. It needs a token with only the `gist` scope, which is kept in the browser and never in this repo. Changes from both devices are merged. Uploaded audio, screenshots and EWI settings are not synced.

## Run it

Open `index.html` in a browser. No build step.

## Publish with GitHub Pages

Repo Settings > Pages > Deploy from a branch > `main` / root.
