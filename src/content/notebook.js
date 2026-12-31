/* ============================================================================
   FROM THE NOTEBOOK: things that went wrong on our own projects and what we
   did. Every one is true and comes from the project's own notes or code. When
   a new one happens, write it here in the words you would use at the bench.
   ========================================================================= */
export const stories = {
  clockwave: { plan: 'note-clockwave', h: 330, alt: 'Three square waves against a fixed grid: one 10% too fast, one 10% too slow, and one that fits',
    title: 'The chip that tunes its own clock.', from: 'Missed-call switch',
    text: 'The clock inside this chip can be 10% off, which is too much to talk to a modem. So on its first start it tries one setting after another until the modem answers, and remembers it.' },
  ringing: { plan: 'note-ringing', h: 330, alt: 'Three columns, our chip, the modem and the caller: the chip says hang up, the modem answers OK, the caller keeps ringing. A second command ends the call',
    title: 'The modem said OK. The phone kept ringing.', from: 'Missed-call switch',
    text: 'Some GSM modems accept the command to hang up, answer OK, and do nothing. Ours did. It needed one extra setting, and a second command that really ends the call.' },
  chip: { plan: 'note-chip', h: 400, alt: 'An eight-pin chip: the wire from the water tank is crossed out at pin 1, which also resets the chip, and runs to pin 2',
    title: 'Pin 1 was a bad idea.', from: 'Water Guard, 28 December 2026',
    text: 'The sensor kept telling us the water was gone. Pin 1 on this chip is also its reset pin. We moved the wire to pin 2 and gave up a status light for it.' },
  gate: { plan: 'note-gate', h: 300, alt: 'A pump and a light, both with a tick, and a gate with a cross',
    title: 'Good enough for a pump. Never for a gate.', from: 'Missed-call switch',
    text: 'A caller’s number can be faked. For a pump or a light that is a small risk. For a gate or a door it is not, so we do not put this switch on one, even if you ask.' },
};
