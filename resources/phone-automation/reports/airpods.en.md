@@ch decision A | Decision | Build one semi-automatic station first

The operator pairs the AirPods, places both earbuds and closes the lid. The Mac tests in two rounds. In the first, two external microphones listen to the left and right earbuds separately. In the second, two wired speakers take turns playing the same sentence while the left and then the right AirPod records. The software gives four separate results, left playback, right playback, left pickup and right pickup, and keeps the evidence for any retest.

@@w four

**Verify off-ear pickup before spending on the enclosure.** Take a pair of the same model confirmed to work normally. Fix the microphone to the left, then to the right, and check whether the dominant source in the recording changes sides. If it always leans to the same side, sound in both recordings only confirms that the pair as a whole picks up sound. In that case, put playback screening into service first and recheck the microphones one earbud at a time.

@@note Scope | 20 December 2026, prototype plan for a station in France. AirPods Pro 2 is the first trial model; the adaptation for open-fit models is listed separately. Dimensions, times and decision thresholds are all starting points for trials and have not yet been verified by REX on real hardware.

@@ch mutual A | Mutual test | What the 1 cm mutual test can prove

REX’s existing “Sound check” asks for the two earbuds to lie on a soft cloth about 1 cm apart with their sound outlets facing each other, with an expected time of 110 seconds. This suits low-cost first screening. If the left plays, the right records and the level is 8 dB lower than usual, the left speaker may be weak, the right pickup may be obstructed, the cloth may be covering an opening, or the angle may have changed. Facing sound outlets are also not necessarily aimed at each other’s call microphones.

| Method | Evidence it can give | How to use it |
| --- | - | --- |
| Left plays and right records, right plays and left records | Whether the expected sound arrives over the current path | Record a result for each direction. After an anomaly, use external equipment to separate the faults |
| The same earbud plays and records at once | How much sound the system returns after acoustic leakage and internal processing | Usable as an R&D comparison. Echo processing and the Bluetooth mode change the result, so do not use it alone to declare a fault |
| One centred speaker, one recording with left selected and one with right | Whether speech comes back and whether it is clearly intermittent | Suitable for first-day verification. A single identical source can hardly reveal that both recordings came from the same side |
| Two external microphones plus two independently controlled speakers | Playback performance per earbud, and directional evidence for the two pickup recordings | Recommended REX version. Left and right microphones get separate conclusions only after the side-selection check passes |

**If the existing software keeps the mutual test, do one check first.** Open the AirPods input, then read the number of output channels, and use an independent recording device to verify that the channels are really separate. If the output has been merged, record only “sound present, whole pair”. If the two sides can still play independently, fix the left microphone, play left, then right; then fix the right microphone and repeat, saving the four segments separately. Replace the soft cloth with a fixed holder with stops, compare only with good units in the same placement, and never feed the microphone back to the earbuds in real time.

@@w unknowns

**Even with all four self-recording and mutual-recording combinations completed, an independent reference is missing.** In a linear approximation, each recording contains three terms: speaker output, propagation path and pickup gain. If every speaker becomes weaker and the pickup gain rises by the same amount, the readings can stay unchanged. Real earbuds also adjust the signal. Apple also states clearly that when a Bluetooth headset microphone is used on a Mac, playback quality and volume may drop, and crackling may even occur. [Apple note on Bluetooth sound quality](https://support.apple.com/en-us/102217)

The industry offers methods to refer to. [Listen’s measurements on AirPods Pro](https://www.listeninc.com/bluetooth-earbud-test-measurement/) first check the fit seal, measure left and right frequency response, tracking difference and distortion, then test the uplink with an artificial mouth. [Blackbelt360’s process for used AirPods](https://www.blackbelt360.com/diagnostics-for-airpods) includes guided listening per earbud, microphone level, a fixture and transaction records. Its public description gives no verification results for automatic side separation. The two-source check below is a method REX can trial.

@@ch verify A | Good-unit check | Verify the step most likely to fail on one good pair

1. **Leave the enclosure for later.** Find a pair of the same model known to work normally for calls and playback, and turn off Automatic Ear Detection. With both earbuds out of the ear, measure whether independent left and right signals play steadily, and whether the microphone can be switched and speech returned. Use a clean unit of your own for the comparison with a real call; used incoming units do not need to be worn.

2. **Verify the pickup side.** If two wired speakers with separate channels are available, test as in round B below. If there is only a spare phone, disconnect its Bluetooth link to the AirPods and play the same short sentence through the phone’s speaker at two marked symmetrical positions in turn, with the Mac fixed on the left microphone, then on the right. Look only at whether the direction flips; do not compare sound quality yet.

3. **Make one deliberate mistake.** Leave the setting on the left, record again and pretend this is the right-side recording. If the system still judges both microphones normal, fix the side-selection check first. Then repeat this counterexample with the right side.

4. **Decide whether to continue.** If normal speech cannot be recorded off-ear, or the sides of known good units can never be separated reliably, automate playback first. For pickup, keep a quick check of the whole pair and a manual single-earbud recheck, so that the same recording is not counted twice.

**Comparison with a real speaker.** The [AirPods Pro 2 specifications](https://support.apple.com/en-us/111851) list dual beamforming microphones, an inward-facing microphone and a speech-detecting accelerometer. [HEAD acoustics’ test research](https://www.head-acoustics.com/vibridge) explains that an airborne speaker can hardly reproduce the tissue vibration of a person speaking. A low level in the box may come from posture and processing algorithms. The station can assess the processed voice returned from the selected side; it cannot establish the health of each internal microphone.

@@dock fixture

@@ch fixture A | Fixture | Two-earbud station and section through the clamping | fixture

Each earbud has its own position. The sound outlet points down at the measurement microphone, and the exposed pickup openings face their respective speaker. The base plate handles location and the microphone stand handles height; the two are fixed separately.

@@w section

### Print the locating parts for version one on a Bambu Lab A1

The [Bambu Lab A1 quick start guide](https://cdn1.bambulab.com/documentation/quick-start-a75adcb1d5d5e/Quick%20Start%20Guide%20for%20A1.pdf) lists a 256 × 256 × 256 mm build volume, which holds the base plate of this design. [Listen’s production coupler](https://www.listeninc.com/products/audio-testing-hardware/production-ear-coupler/) also uses replaceable inserts and supports printed adapters for irregularly shaped earphones. The through-hole plate in the test kit only fixes relative positions and does not have the acoustic properties of a standard ear simulator.

| Part | Prototype dimensions and material | Assembly notes |
| --- | - | --- |
| Base plate | 216 × 84 × 5 mm, 140 mm between the two hole centres | Trial print in PLA first; change to PETG once stable if wanted. Supported by two crossbars, fixed with 4 sets of M4 hardware |
| Two replaceable test plates | 54 × 60 × 2.4 mm each, 8 sets of M3×12 in total | Notch towards the operator. Apply a replaceable thin silicone pad and add side stops and a stem stop, clear of the vents, sensors and pickup openings |
| In-ear Pro models | Try Ø8, 10 and 12 mm holes, starting with one Ø10 plate | Use clean test ear tips of the same generation and size, with fixed contact depth and pressure. Rest lightly on the soft edge with nothing blocking the hole; do not push the tip into the hard hole |
| Open-fit AirPods | Start from an open Ø15 mm hole | Fix the angle with three soft supports and keep the natural leakage. Change the holder to suit the exact shape; avoid pressing it hard into a sealed earbud |
| External measurement microphones | Passed from below through a Ø30 mm clearance hole; first try 5–6 mm to the end face | Clamp the two separately, with the microphone heads not touching the plate. Bodies, XLR connectors and bent cables sit below the plate; set the stand height once the real parts are mounted |

**Print one test plate first.** Trial print with a 0.4 mm nozzle, 0.20 mm layer height, 3 walls, 20% infill and the lettering facing up. If the sound outlet sits 1 mm above the top face of the test plate and the target total distance is 5 mm, subtract the 2.4 mm plate thickness: the microphone head should be about 1.6 mm below the bottom face of the test plate. Measure depth from a reference on the housing and do not touch the mesh. The hole marking only gives millimetres. Print the second plate after the soft pad and stops have been settled on the real parts.

@@ch cover A | Enclosure | Position of the acoustic enclosure and speakers | cover

- **Set the positions on an open stand first, then add the enclosure.** Start the layout with an upper cover of 400 mm clear width, 350 mm depth and 230 mm height. These dimensions are the space left after the lining; the microphone stand under the plate is extra. Try the two speakers and the cable runs with cardboard first. Each speaker is about 122 × 116 × 115 mm with its driver tilted up 45°. Use an adjustable wedge mount to aim the axis at the matching earbud stem, first try 80–120 mm from driver to pickup opening, and keep left and right equal. Add a removable divider in the middle without blocking the direct sound. [Creative specifications, France](https://fr.creative.com/p/speakers/creative-pebble-v2)

- **Build the enclosure from board or use a ready-made hard case.** Try 12–18 mm plywood, a seal all round, a lid with compression latches, 20–30 mm of absorbent material inside and vibration-damping feet. Close the cable openings and the area around the microphone bodies with flexible material to avoid hard contact. Foam mainly reduces reflections inside the box; blocking outside sound also depends on the walls and the seal. Support the speakers separately from the measurement plate and leave space behind the drivers. Avoid closing the Bluetooth device completely inside a metal shielded box.

- **Let measurements decide whether to make it thicker.** Fix the external noise source and the gain of both channels, record 10 seconds empty with the lid open and 10 seconds with it closed, then repeat when the warehouse is busy. For each frequency band, look at the noise reduction, the repeatability on good units and the Bluetooth dropout rate. If low frequencies follow the vibration of the bench, deal with the feet and microphone stand first. If only one peak or dip moves with the lid, change the internal reflections and positions first. [KLIPPEL guide to wireless audio quality control, §2.4, §4, §5](https://www.klippel.de/fileadmin/klippel/Files/Know_How/Application_Notes/AN_76%20QC%20Testing%20of%20Wireless%20Audio%20Devices.pdf)

To report standard sound pressure, ear-canal frequency response or noise reduction externally, add a calibrated ear simulator with a suitable pinna and sound field. The occluded-ear simulator of [IEC 60318-4](https://webstore.iec.ch/en/publication/1445) is intended for insert earphones and simulates ear-canal impedance over 100 Hz–10 kHz; leakage in real wear may still differ. These sealed conditions cannot be applied directly to open-fit models.

@@ch wiring A | Wiring | The two lines: pickup and playback | wiring

@@w chain

1. **Pickup line.** Switch phantom power off and turn volume and gain down. Connect the left external microphone by XLR to interface input 1 and the right one to input 2. Once connected, switch on +48 V. Record both channels in sync on the same audio interface; 48 kHz, 24-bit is suggested. Adjust the preamps with a good unit first, leave about 12 dB of headroom for peaks, then mark and lock the knobs.

2. **Playback line.** Connect the stereo PHONES socket on the front panel of the interface to the adapter above, then to the speakers’ 3.5 mm analogue cable; USB-C supplies their power separately. A single balanced output on the rear panel carries only one channel. Turn off Direct Monitor, software input playback and automatic levelling to avoid feedback and howling. Start from a low volume, and only when nobody is wearing the earbuds and the station is confirmed ready.

3. **Channel check.** Check both microphone and preamp chains in turn with the same source at the same position, then swap positions to trace any deviation. Build a separate baseline for each side with the same stable good pair. The manufacturer gives a [sensitivity tolerance of ±3 dB for the ECM8000](https://www.behringer.com/en/products/0506-AAA), so the raw difference between the two channels cannot be used directly to judge an imbalance. The [UMC202HD specifications](https://www.behringer.com/en/products/0805-AAR) state Mac CoreAudio support, input power supply and headphone socket type.

@@enddock

@@ch budget A | Budget | Purchasing budget in France

This assumes a Mac and a printer are already available. Web prices are those seen at the time of this search; promotions, shipping and stock will change. Verify side separation with borrowed stereo speakers before buying permanent equipment.

@@w podbudget

If the Mac only has USB-C and no suitable adapter is at hand, allow for a [USB-C to USB-B cable, €14.90](https://www.thomann.fr/udg_ultimate_usb_2.0_cable_s15b.htm). Estimate the enclosure and lining at €35–80, the microphone stand and fasteners at €20–45, and printed parts and soft pads at €10–20, which makes €65–145 for the mechanical parts. **The whole set comes to about €207–302.** The lower bound reuses existing cables and the upper bound includes a new data cable. Labour, shipping, extra power supplies, calibration equipment and rework are not included.



@@ch mac B | Mac settings | Settings on the Mac and in the REX software

| Item to check | Action and what to do on failure |
| --- | - |
| Pairing and identification | Record the left and right model, firmware, macOS version, ear tips and fixture version. Stop nearby devices from taking the connection, and confirm that the connected earbuds are those of the work order. Suspend automatic verdicts when the model, firmware group or mode does not match |
| Off-ear playback | System Settings → name of the AirPods → turn off “Automatic Ear Detection”. If it is not shown, open “Audio & Routing” first. Apple’s instructions assume the AirPods are worn and connected, so verify that this model lets the setting be changed and kept off-ear |
| Left and right independent | System Settings → Accessibility → Audio, turn off “Play stereo audio as mono”. [Sound → Output](https://support.apple.com/en-us/guide/mac-help/mchlp2256/27/mac/27), balance centred. Turn off Spatial Audio, head tracking, Personalized Volume, Conversation Awareness, app EQ and other adjustable items |
| Listening mode | If “Off” can be selected, build the baseline in that mode. If it is not offered, fix one repeatable mode and build a separate library for it. Record the actual state and do not assume all built-in processing is off |
| Earbud microphone selection | System Settings → name of the AirPods → Microphone, clicking “Audio & Routing” first if needed. Select “Always Left AirPod”, then “Always Right AirPod”. In apps that support microphone modes, choose “Standard” |
| Permissions | “Privacy & Security → Microphone” is for recording. “Accessibility” is only for authorising interface control. Allow automatic control to be skipped when the side is chosen by hand; do not start recording if the recording permission is missing |

For the basis of these settings, see Apple’s pages on [left and right microphones and Automatic Ear Detection](https://support.apple.com/en-us/108764), the [mono option](https://support.apple.com/en-us/guide/airpods/dev2b840e13e/web), [listening modes](https://support.apple.com/en-us/guide/airpods/dev6d977ff21/web) and [recording modes](https://support.apple.com/en-us/121587). Menu locations change with the system version and the model.

@@ch dev B | Development | Implementation order for developers

- **Keep audio device selection separate from the left/right microphone setting.** Use [Core Audio](https://developer.apple.com/documentation/coreaudio/audiohardwaredevice) to confirm the device UID, actual sample rate, stream configuration and number of output channels. Round A opens only the USB input. Round B sends speech only to the wired speakers and opens the AirPods input separately. Do not rely on the system default device staying the same. When a device, sample rate or channel change event arrives during a switch, stop the current segment and confirm again.

- **Side selection needs a second check.** Among the public interfaces found in this search, none guarantees that native macOS can reliably force the left or right AirPod, or export the raw signal of each microphone. Start with manual selection, then try [Apple’s accessibility interface automation](https://developer.apple.com/library/archive/documentation/LanguagesUtilities/Conceptual/MacAutomationScriptingGuide/AutomatetheUserInterface.html). Find controls by role and value and avoid fixed coordinates. Work in this order: stop capture, set the side, read it back, reopen, check the actual device, play the side-separation speech. If control fails, show the manual steps.

- **Build records from the measured format.** [Apple’s firmware notes](https://support.apple.com/en-us/106340) document high-quality recording for certain models, systems and apps. Do not hard-code the return signal as always 8 or 16 kHz, and do not infer the real Bluetooth bandwidth from a 48 kHz export. Bluetooth can have latency and clock drift, so start recording before playback and locate each segment from the recording. If drift or dropouts exceed what can be corrected, retest. [Listen’s handling of the Bluetooth clock](https://www.listeninc.com/bluetooth-headset-measurement-sequence/)

- **Restore the settings on every exit.** Before running, save the original volume, input and output, microphone selection, ear detection and listening mode. After completion, cancellation or disconnection, stop the output and restore whatever can be restored. List each item that cannot be restored. If the system falls back to the built-in microphone or speakers after a disconnection, discard the round and never resume playback automatically.

@@ch run B | 110 seconds | One run through the existing 110-second screen

@@w seconds

**Counting pure test signals only, with 3 seconds of voice, the total is 46.6 seconds.** Allow 10 seconds for the pre-check and noise floor after connection, 17 seconds for round A including the recording margins, about 18 seconds for each of the two round B recordings, 20 seconds in all for switching and confirmation, and 7 seconds for analysis and restoring, about 90 seconds in total. The remaining 20 seconds cover waiting or reopening. First pairing, manual handling, cleaning and refitting are extra. Set the time promised on the screen from the measured 90th percentile.

| Round | Mac output | Recording input | Evidence needed |
| --- | - | --- | - |
| A · Playback | AirPods in stereo | USB 1 and 2 recorded together | Left external microphone dominant when left plays, right external microphone dominant when right plays |
| B1 · Left pickup | Wired speakers: left, right, right, left | Left AirPod selected | Same sentence stronger from the left speaker, speech complete |
| B2 · Right pickup | Exactly the same file played again | Right AirPod selected | The advantage should move to the right speaker, speech complete |

@@dock rounds

@@ch roundA B | Round A | Round A: left and right earbuds play separately | roundA

Quit meeting and chat software, and close the Sound page in System Settings and any other program using the AirPods microphone. Confirm that only the USB input is open. Use A_stereo.wav from the test kit, start the external microphones about 1 second early, leave about 1 second after the end, and save an unprocessed two-channel WAV. Do not listen to the low-level file with the earbuds in your ears either.

@@w signal

| Sound | Left ear period (seconds) | Right ear period (seconds) | Purpose |
| --- | -: | -: | --- |
| Band-limited pink noise | 1.0–2.2 | 8.0–9.2 | Check that placement is stable and low frequencies show no sudden change |
| 150 Hz–8 kHz logarithmic sweep | 2.5–5.5 | 9.5–12.5 | Compare band energy on each side and leakage to the other side |
| 1 kHz pure tone | 5.8–6.8 | 12.8–13.8 | See short dropouts and find where abnormal sounds occur |

The file is 48 kHz, 16-bit, 15 seconds long, with a peak of about −20.3 dBFS. First check whether both sides play at once, left and right are swapped, or one channel is overloaded. Add a second, already verified safe level only during a retest, to trace distortion that appears with volume. For coil rub, rustling or clicks, confirm with the recording, the spectrum and a second bench together; the current script does not output a standard distortion figure.

@@ch roundB B | Round B | Round B: external sound, left and right earbuds listen in turn | roundB

1. **Check the sound field.** With the station empty, place the external microphones temporarily near the actual pickup openings on both sides, or reproduce these two points with a locating template. Play the same sentence from each speaker and confirm that the matching side dominates each time and that the near-side levels are close. Then return the external microphones to their positions and recheck the height. If separation is unstable, adjust distance, divider and angle first; never solve it by raising the overall volume.

2. **Prepare fixed speech.** Record a short sentence by a real person, 2–4 seconds with natural pauses, such as “Please put the blue box, on the third row”. Use speech you have the right to record and reuse, never customer conversations. Generate four segments with the same content in the order left, right, right, left, with 0.6 seconds of silence between segments and 1 second at each end. This order reveals gain changes at the first start and on repetition. Voice algorithms may suppress pure tones. [Listen on signal choice](https://www.listeninc.com/headphone-testing-part-2/) and [RTINGS voice test](https://www.rtings.com/headphones/tests/microphone/recording-quality)

3. **Record one round each.** Select the left microphone first, and confirm that the wired speakers are still the output and the same earbuds still the input. Start recording early, play the whole four-segment file, then stop. Switch to the right microphone and repeat exactly. Save two mono recordings without normalisation. If there are actually several input channels, identify the valid one before exporting; do not mix them blindly.

4. **Recheck the direction.** For each recording, subtract the mean decibel level of segments 2 and 3 from that of segments 1 and 4 to get D. As a first trial, require D ≥ +3 dB for the left microphone and D ≤ −3 dB for the right, with both comparisons in each recording pointing the same way. If both rounds lean left, check side selection first. If the direction is the opposite of what is expected, check the speaker cables and left/right labels first. Too small a directional difference may come from automatic gain or crosstalk.

5. **Retest one earbud at a time when the side is unclear.** Switch back to “Automatically Switch AirPods”, put the other earbud in the case and close the lid, reconnect, make a trial recording in the same position, then change sides. Apple states that [a fixed selection is kept even when the earbud is in the case](https://support.apple.com/en-us/guide/airpods/dev57e5b7e58/web), so placing it in the case is not enough to force a microphone change. Apple’s [single-earbud troubleshooting procedure](https://support.apple.com/en-us/100494) concerns playback, and its use for recording on a Mac still has to be verified. Build a separate reference for single-earbud mode; its values cannot be mixed directly with those for two earbuds.

@@enddock

@@ch direction B | Direction gap | Calculate the directional difference D from four segments

The four segment levels are written E1, E2, E3, E4, played in the order left, right, right, left. The two “left speaker minus right speaker” differences are E1 − E2 and E4 − E3, and their mean gives D. Compare direction only within each recording, because automatic gain can make the absolute levels of two recordings impossible to compare.

@@w direction

Each recording is first converted to 16 kHz, and the energy between 300–3,400 Hz is extracted every 10 milliseconds. The relative start is first estimated from the envelope of the whole segment, then each sentence may be aligned separately within 150 milliseconds either way. The time offset includes the recording lead time, so it cannot be used to report Bluetooth latency.

| JSON status | Meaning and action |
| --- | --- |
| expected_reversal | D ≥ +3 dB with left selected, D ≤ −3 dB with right selected, and the two differences in each round point the same way. This supports the two pickup paths being distinct; intelligibility, dropouts and abnormal sounds still have to be checked. |
| same_side | Both rounds favour the same side. Check the recording input, the setting read back and the speaker positions, reopen capture and test again. |
| reversed_labels | The direction is reversed in both rounds, with left and right labels swapped. Check cables, earbud positions and file names. |
| uncertain | In at least one round the advantage is too small or unclear. Adjust the divider or source positions, or switch to an independent single-earbud recheck. |
| invalid | In at least one round the data quality or file does not meet the requirements. Keep the reason, investigate and record again. |

Exit code 0 means the expected reversal, 1 means another analysable status, and 2 means invalid data or a parameter error. When integrating, read `state` and `reasons` from the JSON; never record a non-zero exit code directly as an earbud fault.

@@ch judge C | Verdict | How to reach a verdict

**First decide whether the measurement is valid, then discuss the earbuds.** dBFS is the level of the recording relative to digital full scale and cannot be taken as the sound pressure at the ear in dB SPL. The table below lists recheck triggers for the trial phase, for use while collecting data. Apple gives no pass limits for used earbuds in the public documents cited above.

### Baseline from good units of the same model on the same station

For each frequency band and each side, take the median level of good units of the same model at that position. Subtract the median for that side from the measured value to get the deviation Δ. The corrected left-right difference is Δleft − Δright. Look at both, so as to find imbalance and also earbuds where both sides have become weak. After changing the audio interface, gain, microphone stand, ear tips, fixture or system, recheck the baseline before continuing.

**Example, with data for calculation only.** At 1–2 kHz, the good unit reads −35 dBFS on the left and −38 dBFS on the right, and the unit under test −42 and −39 dBFS. The raw left-right difference is only 3 dB, yet the left is 7 dB below its own baseline and the right 1 dB below, so after correction the left is 6 dB weak. The first step is to refit the left earbud and check the mesh. If both sides are 7 dB low, the left-right difference is zero, but overall volume and blockage on both sides should still be ruled out first.

@@w baseline

| Item | Condition for the first trials | Operator action |
| --- | - | --- |
| Measurement validity | Device or channel changed, overload, reference signal not located, or a round A band less than 12 dB above the noise floor | Mark as invalid, or mark that band as unusable. Repeated silence goes to the dedicated no-sound recheck |
| Imbalance | In at least two adjacent bands within 500 Hz–4 kHz, the corrected left-right difference has the same sign and reaches 3 dB in absolute value | Play again, refit, then measure a good unit. See whether the anomaly follows the earbud or the station |
| One or both sides weak | In at least two adjacent bands within 200 Hz–6 kHz, 6 dB or more below the good units for that side | Check mode, volume and hole position. If low frequencies stand out, check for leaks first; if high frequencies stand out, check angle, blocked openings and dirt |
| Dropouts or abnormal sound | Weakest 25 ms window at 1 kHz more than 12 dB below the median, or noise repeating at a fixed moment | Keep the waveform, and change position or host to check for radio interference. A single dropout is not a verdict of speaker damage |
| Whether pickup can be measured | In round B, envelope correlation of at least 0.50 for the whole segment and each sentence, speech at least 10 dB above the pauses, and no more than 3 dB between two plays from the same source | If not met, check speech, noise, gate, devices and placement. Speech minus pause only describes the current chain and is not the true signal-to-noise ratio of the microphone |
| Whether pickup sides are separated | D flips as expected between the two recordings, and the setting read back and source self-check are both normal | This only shows that the directional evidence is consistent. Until confirmed, show “pair picks up sound, left/right to be confirmed” |
| Voice return quality | Once side separation is valid, check the near-side sentence for clarity, missing words, breaks and pops. A near-side level persistently 6 dB below good units at the same settings can trigger a recheck | Combine the speech envelope with human listening. Automatic gain can hide a weak microphone, so do not pass on volume alone |

The script divides the sweep into five bands: 200–500, 500–1,000, 1,000–2,000, 2,000–4,000 and 4,000–6,000 Hz. 6–7.5 kHz is for observation only. Each band is the energy in that band within the same time window, so the absolute values cannot be joined up as a calibrated frequency response. [Audio Precision application note on repeated fitting, pages 13–14](https://www.cieri.net/Documenti/Misure%20audio/Audio%20Precision%20-%20Application%20Note%20%282016%29%20-%20Headphone%20Electroacoustic%20Measurements.pdf) shows the differences caused by seal and insertion depth.

@@ch retest C | Retest | Retest and routing rules

| Status | Condition | Station action |
| --- | - | --- |
| Run invalid | Input fallback, unclear side selection, background too loud, recording interrupted, or device or fixture self-check abnormal | Keep the reason, correct it and test again. If any item is invalid, the pair cannot pass |
| Recheck needed | A valid measurement exceeds a limit for the first time, an abnormal sound appears, or several measurements contradict each other | Refit and retest. Check the mesh and ear tips; if necessary, clean, dry fully and test again |
| Anomaly confirmed | The same problem recurs steadily after refitting, a good unit is normal on this station, and an independent acoustic path or single-earbud retest confirms it | Name the specific function, for example “left playback persistently weak” or “right side returns no voice on calls”. Move to repair or manual grading and keep the raw records |
| Item passed | The model has been verified, the measurement is valid, the values are within the range set by measurement, and requirements such as abnormal sound have been covered | Show “acoustic function screening passed” only when all four items pass. For an unverified model, output only measurements and recheck results |

**Special handling of silence.** If the script cannot find the sweep or the return is continuously silent, first run a good unit through the same channel and confirm battery level, pairing, mute, output target and input permission. Then test the problem earbud on an independent recording or playback path. If it is still silent, record a functional anomaly. Avoid retrying a truly silent earbud in an endless loop.

**Retest after cleaning.** Check by model which meshes may be cleaned. Where Apple’s wet mesh cleaning applies, let the earbuds dry for at least two hours, and until completely dry, before using them or putting them in the case. Do not poke the mesh with sharp objects. Use replacement test ear tips and cleanable contact pads, and keep earbuds awaiting cleaning apart from cleaned ones. Keep the results from before and after cleaning. [Apple cleaning guide, standard models](https://support.apple.com/en-us/102672) and [Pro cleaning guide](https://support.apple.com/en-us/120409)

@@ch proof C | Release evidence | Repeatability and blind testing before release

[CRYSOUND’s guide to testing used earphones](https://www.crysound.com/blog/rapid-testing-returned-used-headphones/) advises verifying the fit and abnormal samples by model before setting decision ranges. REX should use its first batch of samples for tuning and blind testing, and manage the two separately.

1. **Measure the station itself.** Run the same good pair 5 times in a row without moving it, then take it out and replace it completely 10 times. Focus on the bands within 500 Hz–4 kHz and first aim for a refitting standard deviation of no more than 1 dB. If results are stable without movement but vary widely after refitting, change the stops first. If they also drift without movement, check device mode, gain, radio environment and noise. Record low and high frequencies separately.

2. **Build the reference for the first model.** Try 10–20 pairs of the same model independently confirmed as normal, each refitted twice by each of two operators. Take the median per pair first, then the median across pairs, so that no single pair weighs too much. The script in the test kit takes the median directly over recordings, so provide one representative recording per pair during the trial run. For the formal library, calculate in the two steps above. Observe the normal variation first, then use samples with confirmed imbalance, muffled sound, dropouts, distortion and weak microphones to see whether they can be told apart. Do not release automatically on any item without defective samples for now.

3. **Check false passes and false rejects.** Split the tuning group and blind group by whole pair; retests of the same pair must not fall into both. Have another person label them first from independent playback, calls or repair results, with the labels hidden from the operator. Count per item the faulty samples passed, the normal samples misjudged, the invalid rate, the retest rate and the time taken. List invalid and recheck cases separately and state the denominator, so that they do not quietly disappear from the statistics.

4. **Run negative controls.** Deliberately turn on mono, swap the XLR inputs, fix the same earbud microphone twice, block the fixture’s acoustic path and change the overall volume. The system should identify the configuration problem or send the unit for recheck. These simulations do not replace genuinely damaged samples.

5. **Decide whether automatic release is possible.** For example, to support the claim “the miss rate for this type of fault is below 5%”, under a simple binomial model with independent, identically distributed samples and one-sided 95% confidence, that type needs at least 59 independent faulty samples even with zero misses. The upper bound for zero events is `1 − 0.05^(1/n)`, where n is the number of independent faulty samples. For the calculation, see [NIST one-sided exact binomial confidence limits](https://itl.nist.gov/div898/software/dataplot/refman2/auxillar/exacbino.htm). A few sample units only serve to verify feasibility, and measuring the same pair repeatedly does not increase the number of independent samples.

At the start of each shift and after each fixture change, first run one retained good pair and one sample with a known anomaly. If the good pair looks abnormal or the abnormal sample unexpectedly passes, suspend automatic verdicts and review the records made since the last successful self-check. After a change of macOS or AirPods firmware, run side selection, repeatability and fault controls first, then decide whether to keep the old reference.

@@w bound

@@ch app C | Integration | Integration into REX “Sound check”

**Turn the three-step guide on the existing page into actions the operator can check.** Step one: check the work order, model and fixture number. Step two: place the earbuds by L and R, sound outlets down and stems against the stops, close the lid, and do not wear them at any time. Step three: click start and follow the progress display “Environment check → Left/right playback → Left microphone → Right microphone → Routing check → Results”. Allow manual microphone selection and cancellation.

**Keep four independent statuses on the results page.** For each item, show the measured value, the reference for the same model, the deviation, the reason for a recheck and the suggested action. Examples: “Left earbud 7 dB low at 1–2 kHz, place the left earbud again and check the mesh” or “Both recordings lean left, select the right microphone again”. List untested items separately, including noise cancellation, transparency, battery life, water resistance, authenticity and all internal sensors. Avoid a total score that hides silence on one side.

@@w result

**Save traceable evidence.** For each run, record the work order, model and firmware, system and app versions, fixture and baseline versions, mode, volume, preamp positions, input and output UIDs, sample rate and channels, round A deviations per band, round B correlation and directional difference, reasons for anomalies, and results before and after a retest. Record only during the measurement window, limit access to and retention of the raw audio, and keep metrics and the necessary abnormal clips as a priority.

@@ch kit D | Test kit | Test kit and order of the trial run

@@w podfiles

1. Unzip REX-airpods-kit.zip. Read the Markdown start guide first, then install NumPy and SciPy following the instructions in the audio folder. Run `python3 selftest.py` to check the local calculations; it does not access any audio device.

2. On the Mac, first record by hand using [Audacity’s device and channel selection](https://manual.audacityteam.org/man/usb_recording.html). Play the test file from a separate player and turn off [input monitoring](https://manual.audacityteam.org/man/recording_preferences.html) in the recording software. Export only the raw recording, so that the original test signal is not mixed in and does not cause a false pass.

3. Record good units and the unit under test first, then run `python3 compare.py current.wav --reference good01.wav good02.wav`. Replace every WAV in the example command with your own recordings.

4. Generate the speech source with `python3 make_voice.py speech.wav`, then record the left and right microphones separately. Run `python3 b_check.py B_LRRL.wav mic_L.wav mic_R.wav --json`. A direction that matches expectations only supports side separation and cannot be turned directly into “microphone passed”.

5. Find the positions on real parts with the test plates in the fixture folder, settle the soft pads and stops, then print the complete locating plate. The test kit has been through digital geometry checks and synthetic signal tests. The scripts handle offline analysis; Bluetooth pairing, automatic switching, recording and playback control and integration into the REX application still have to be completed on the target Mac.

@@ch sources D | Sources | Links for checking

@@w allsources
