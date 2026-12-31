/* ============================================================================
   FROM THE NOTEBOOK: things that went wrong on our own projects and what we
   did. Every one is true and comes from the project's own notes or code. When
   a new one happens, write it here in the words you would use at the bench.
   ========================================================================= */
export const stories = {
  ringing: { ink: 'ringing', alt: 'A sketch: the modem says OK while the phone beside it keeps ringing',
    title: 'The modem said OK. The phone kept ringing.', from: 'Missed-call switch',
    text: 'Some GSM modems accept the command to hang up, answer OK, and do nothing. Ours did. It needed one extra setting, and a second command that really ends the call.' },
  chip: { ink: 'chip', alt: 'A sketch of an eight-pin chip: the wire from the water tank is crossed out at pin 1 and drawn again to pin 2',
    title: 'Pin 1 was a bad idea.', from: 'Water Guard, 28 December 2026',
    text: 'The sensor kept telling us the water was gone. Pin 1 on this chip is also its reset pin. We moved the wire to pin 2 and gave up a status light for it.' },
  gate: { ink: 'gate', alt: 'A sketch: a pump and a light with a tick, a locked gate crossed out',
    title: 'Good enough for a pump. Never for a gate.', from: 'Missed-call switch',
    text: 'A caller’s number can be faked. For a pump or a light that is a small risk. For a gate or a door it is not, so we do not put this switch on one, even if you ask.' },
  powercut: { ink: 'powercut', alt: 'A sketch of two saved copies of a message: a power cut spoils the new one, so the board shows the last good one',
    title: 'What if the power goes while it is saving?', from: 'SMS notice board',
    text: 'The board keeps two copies of your message. If saving is cut short, it goes back to the last good one. We cut the power at every step of the save, in a simulator, to be sure.' },
  clockwave: { ink: 'clockwave', alt: 'A sketch of three clock signals: too fast, too slow, and right',
    title: 'The chip that tunes its own clock.', from: 'Missed-call switch',
    text: 'The clock inside this chip can be 10% off, which is too much to talk to a modem. So on its first start it tries one setting after another until the modem answers, and remembers it.' },
  frames: { ink: 'frames', alt: 'A sketch of a film strip crossed out, with a smooth line for our computer and a jerky one for an office PC',
    title: 'We threw out our own home page.', from: 'This website, 31 December 2026',
    text: 'It used to fly a camera over a circuit board while you scrolled. It looked lovely here and stuttered on an ordinary office PC. If your visitors cannot scroll it, it is not good design.' },
};
