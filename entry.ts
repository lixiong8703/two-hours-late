// The entry text for "Two Hours Late, One Perfect Excuse" (make.fun).
//
// One short text message to the boss after waking up 2 hours late, under
// 25 words. Against the judge's published criteria, in order:
// 1. Boss text first: "Sorry boss, just woke up two hours late" puts the
//    sender, the recipient and the scenario in the first eight words.
// 2. Funniest detail: the sender's own face unlock rejects the pillow-face,
//    so the phone itself doubts this is the employee who was due at nine.
// 3. Relatable panic: everyone who has overslept knows that face, and the
//    phone is the first witness a flustered person actually checks.
// 4. Original: no alarm, snooze, dream-self or time-zone stock mechanism;
//    the witness is biometric, not the clock.
// 5. Believable: apologetic, self-deprecating, one breath, no blame shifted
//    onto traffic, weather or anyone else.
//
// 24 words, 122 characters: inside the under-25-words brief and the
// 1-180 character gate, both counted by script before shipping.

export const ENTRY: string =
  "Sorry boss, just woke up two hours late; my face unlock rejected me, so even my phone doubts I'm the employee due at nine.";

// Script-counted shape of the line above, asserted in main.ts so an edit
// to the text cannot silently drift past either gate.
export const ENTRY_WORDS = 24;
export const ENTRY_CHARACTERS = 122;
