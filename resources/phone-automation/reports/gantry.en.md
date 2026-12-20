@@ch decision A | Decision | Build a single station first

The operator places the phone, connects the data cable, and handles the temporary setup and the reset. Two motors move one capacitive stylus, and a camera watches the screen response. Verify tapping first with known-good phones and faulty phones. The first version does not plug or unplug the port, press side buttons, load or unload phones, or grade a whole phone. The base is the open-source PhysiClaw chassis. REX added a liner for the standard iPhone 15, a dummy phone, a calibration sheet, a two-belt diagram and a standalone page that records each contact.

@@w scope

@@note Current status | REX trial-fit version 1.0, 20 December 2026. Numerical checks are complete. Nothing has been machined, powered up or verified with a real phone.

@@dock main

@@ch structure A | Structure | Part groups | parts

The model is the reference assembly of the chassis, and all dimensions are in mm. The camera and phone are shown as reference outlines. Colours identify the parts.

@@w groups

@@ch corexy A | Two belts | Two motors together set the stylus position | belts

Left motor A drives the lower belt and right motor B drives the upper belt. Both motors are fixed at the far end of the frame. Each turn of a GT2 20-tooth drive pulley moves 40 mm of belt. If only one motor turns, the stylus moves diagonally. Seen from above, if both turn in the same direction, it moves sideways. If they turn in opposite directions, it moves lengthwise.

@@w corexy

@@ch liner A | Trial fit | R1 liner, R2 dummy phone, R3 soft pad | stack

@@w stackfig

**R3 soft pad.** Cut it from adhesive-free silicone sheet 0.5 mm thick, following the DXF or the A4 template, and leave the cut-out for the lenses. From the top face of the original tray upwards, the stack is the R1 base, 4 mm, then R3, about 0.5 mm, then the standard dummy phone, 7.8 mm. The theoretical screen plane rises 12.3 mm above the tray, and the clearance with the stylus raised is about 4.7 mm. If the rear camera bump including tolerance approaches 4.5 mm, a side button is under pressure, material sheds dust or the phone rocks, stop using it at once and modify the liner. The nominal play on all four sides is about 0.35 mm, so measure the real phone before fitting. If the liner is loose, fix its location before any trial touch.

**REX options.** The R1 liner and R2 dummy phone can be printed in PETG by a supplier or on an existing FDM printer. Starting settings for the trial print are a 0.4 mm nozzle, 0.20 mm layer height, 4 perimeters, 5 top and 5 bottom layers, 25% infill, flat face on the bed. The R1 cut-out faces the right side of the phone's top end, with the stop edges facing up. R2 is a block of equal height without lenses or buttons, and its R10 outer corners are a test-piece assumption. Measure the thickness, warping and corners, and sand off all burrs. Never print the complete-machine STEP or the FIT_ONLY assembly file as a whole.

The four support solids were intersected in pairs in CAD at their design positions. All six overlap volumes are 0 mm³, without allowing for print tolerances, the real camera bump or the buttons. The liner and the dummy outline apply only to the first trial fit. Do not infer from them that other models will fit.

@@ch travel A | Travel | Travel and rail-end margins | travel

**In the given position, the two longitudinal rails and one cross rail can cover the rectangular outline of the iPhone 15. The tightest point is the rear rail end, where the carriage has only 5.55 mm of margin left.** This is a check on the design drawing and has not been verified on the real machine. Do not use the four corners of the outline as loaded contact points, and do not enter these figures directly as controller limits.

@@w travel

### Clearances on the drawing

All units are mm. The PhysiClaw assembly coordinates are used: X to the right, Z to the rear, negative Y upwards. Assembly Z corresponds to lengthwise motion on the bench. The lift axis in the program must not be confused with this Z. The assembly pose of the stylus tip centre is (0, 0, 165). The bare phone, face up, is assumed to measure 71.6 × 147.6 × 7.8, with X from −40 to 31.6, Z from 87.4 to 235, the screen plane at Y=4.7 and the flat back at Y=12.5. Buttons, rounded corners, film and the camera bump are not included for now.

| Item checked | Nominal result | How to read it |
|---|---:|---|
| Reachable stylus centre, crosswise X | −54.550 to 54.550 | 150 rail, projected carriage length 40.90 |
| Reachable stylus centre, lengthwise Z | 41.453 to 240.547 | Intersection of the two 240 rails, including the offset of the stylus centre from the carriages |
| Left / right rail-end margin | 14.550 / 22.950 | The only constraint is that the whole carriage stays on the rail |
| Front / rear rail-end margin | 45.947 / 5.547 | Calibration error, braking distance and end stops all use up margin |
| Displacement to the four corners | ΔX is −40 or 31.6, ΔZ is −77.6 or 70 | Any combination of the two sets, four corners in all; the origin refers only to the CAD pose |
| Left and right joining parts and their screws to the longitudinal rails | ≥1.49 | Estimated from the original assembly mesh. Check screw length, head type and seating face |
| Solenoid mount to cross-beam / cross rail | ≥4.60 / ≥10.00 | Print distortion and assembly skew not included |
| Moving parts to the camera gooseneck | ≥7.52 | The closest point is the joint on the right. Check again if the gooseneck pose changes |
| Stylus tip to screen plane | 4.70 | Clearance on the drawing only. Do not use it to set drive time, contact force or full stroke |
| Phone body to left / rear stop edge | 2.00 / 2.00 | The gap does not locate the phone, and protruding side buttons use it up |
| Flat back to honeycomb surface of the tray | 4.50 | A separate pad spanning the holes is needed. The phone must not rest on its lenses |

### Measurements required before using a phone

1. **First make the phone lie flat without rocking.** Measure the thickness of the bare phone, and the maximum protrusion of the lenses from the flat back and its extent. The support face is at Y=17. To keep the screen plane at Y=4.7, the total pad thickness once compressed should equal 17−4.7−measured phone thickness. Cut a relief around the rear camera area and check whether the tray ribs below the cut-out touch the lenses. If the protrusion plus tolerance reaches the pad thickness, cutting the pad alone may not be enough, and the relief and calibration height must be redesigned. Do not stick small feet over the honeycomb holes.
2. **Verify the side buttons and the location.** Place soft stops on frame sections without buttons, and leave space for the side buttons, the charging port and the rear of the plug. Check the 2 mm gap against the protruding buttons and the actual sideways offset. Measure displacement and angle after repeated removal and replacement, and confirm that dragging does not push the phone away. Recalculate the position after adjusting the stops.
3. **Use the equal-height dummy phone first.** With the power off, and once you have confirmed that the drives allow movement by hand, slowly check the full travel of the cross-beam, the four corners and the diagonals. Pay particular attention to the camera arm on the right, the screws, the belts and the wiring. Then check homing, soft limits and stopping margin at low speed with the stylus raised. Stop and investigate any binding, rubbing or lost steps. Do not hit the rail ends as a travel acceptance test.
4. **Check the contact points separately.** First measure the raised clearance, drop distance, rebound and force on the dummy phone. On a real phone, start calibration inside the active display area, away from rounded corners, system gesture areas and the frame. The reference outer diameter of the stylus tip is 8.5 mm, so the first round can start at least 5 mm inside the active area. Test edges, continuous contact and multi-touch separately. Reaching the outline does not prove the whole screen.

### Recalculation

Run `python check.py` in the same directory. It only needs Python 3.9 or later. By default it reads the supplied `bounds.json.gz`, so the original assembly file is not needed. Change the six `phone` coordinates to recalculate for the rectangular outline of another bare phone. If the mechanism changes, extract the data again from the new assembly. The optional `--refresh` is only for rereading `mesh.json` and `mesh/NNN.stl` in the parent directory with the same numbering and poses.

The snapshot comes from PhysiClaw's `physiclaw_assembly_3d.step`. It starts from the assembled bounding boxes of 335 components and takes swept bounding boxes over all translation positions in the motion area. The key clearances of the stylus holder, fasteners, empty bracket and camera arm are refined with triangle bounding boxes. The relative motion screening covered 19,962 pairs, and no overlap remained among the bounding boxes checked. The calculation does not cover duplicate solids, the fit between carriages and their own rails and rail screws, flexible tubing, the two timing belts, extension and retraction under power, distortion, or added fixtures. The lower bounds on clearance apply only to the discrete mesh and the given poses. They cannot serve as physical tolerances or a safety guarantee.

Copyright in the original project belongs entirely to Qiao Qian. For the licence, see LICENSE in the same directory.

@@ch s1 B | Frame | Frame | s1

@@meta PhysiClaw manual, pages 8–12

- Face the machine with the motors and control board at the far end and the charging port towards you.
- Preload 8 sliding T-nuts from item M45 into the upper slots: 2 in each long side and 4 in the far short side.
- Keep 2 more for the cross-beam.
- With the counterbores of the long sides facing outwards, join the four sides with 8 M6×20 screws.
- Measure both diagonals on a flat plate, square the frame, then tighten in stages.
- Fit 4 M21 plates and 8 M5×10 screws at the four corners, then fit the rubber feet with 4 M5×16 screws.

@@ch s2 B | Corner idlers | Corner idlers | s2

@@meta PhysiClaw manual, pages 13–21

- In the rear mounts, insert the M5 square nuts first, then fit the centre screws and the M4 square nuts.
- On each side, the rear pulley axle closest to the motor carries one smooth idler above and one below. The other axle is low on the left and high on the right.
- The front idlers near the operator are also low on the left and high on the right.
- Use a 0.5 mm washer on the lower level. Under a single idler on the upper level, add a 9 mm spacer and a 0.5 mm washer.
- For two levels, each level is a 0.5 mm washer plus an 8.5 mm idler, 18 mm in total.
- Check the shoulder lengths against the drawing.
- Leave a 2 mm gap between the mount and the corner joining plate. On the side joining plate, M5×12 screws go into the mount and M5×10 screws into the extrusion.
- Confirm that each idler turns freely.

@@ch s3 B | Motors | Motors | s3

@@meta PhysiClaw manual, pages 22–27

- Fix the two NEMA 17 motors, item M19, to the M22 plates with 4 button head M3×6 screws each.
- Use 8 mm spacers and M5×16 screws for left motor A, and 12 mm spacers and M5×20 screws for right motor B.
- Do not lock them yet. Keep the tensioning travel.
- Align the left drive pulley with the lower level and the right drive pulley with the upper level.
- Align one of the set screws with the flat of the D-shaped shaft. Once positioned, apply a small amount of medium-strength threadlocker to the metal threads, one screw at a time.

@@ch s4 B | Rails, beam | Longitudinal rails and cross-beam | s4

@@meta PhysiClaw manual, pages 28–43

- Keep the carriages on their rails. Butt the dummy rail flush against the rail end before sliding a carriage across. Clean and lubricate as the manufacturer specifies.
- First fit the two longitudinal rails loosely with 24 button head M3×8 screws and M3 hammer T-nuts.
- Point the flat straight faces of the two mirrored joining parts towards the motors, fit each with 4 countersunk M3×10 screws and tighten diagonally. Preload 1 M5 sliding T-nut at each end of the 185 mm cross-beam and fit it with 2 countersunk M5×12 screws.
- Before the motors are wired, push slowly through the full travel. Adjust until nothing binds, then tighten the longitudinal rails from the middle towards both ends.
- Fix the cross rail with 7 button head M3×8 screws.
- Fit one smooth and one toothed idler at each of the two joints: toothed low on the left and high on the right, smooth high on the left and low on the right.
- All countersunk heads must sit flush.

@@ch s5 B | Timing belts | Two timing belts | s5

@@meta PhysiClaw manual, pages 44–48

- Lay out REX_belts_A4.pdf first.
- Use the five-metre open-ended belt, item M12, to trial-route the first belt. Include the fold-back allowance at both ends of the clamp, then cut two belts of equal length.
- Belt A leaves the lower slot of the clamp to the left, follows the orange diagram from 01 to 07 and returns to the right slot.
- Belt B leaves the upper slot to the right, follows the blue diagram from 01 to 07 and returns to the left slot.
- Teeth run on toothed idlers, and the smooth back runs on smooth idlers.
- Fold each belt back around the clamp posts so that it locks itself. Clamp A first, then fit the clamp to the cross carriage with 4 M3×8 screws, and clamp B last.
- Move the motors to set the tension. Both belts must stay on their own level and untwisted along the whole path.
- The 75 Hz in the original manual applies only to a free span of about 220 mm of the same belt, at the position shown.
- Check belt tracking and the match between the two belts before locking the motor plates.

@@w beltmap

@@ch s6 B | Stylus | Stylus | s6

@@meta PhysiClaw manual, pages 49–52

- With the power off, remove the original nut from the end of the rod and fit M25.
- Extend the two coil wires. Stagger the joints by about 10 mm, crimp or solder each one and insulate it with heat-shrink, away from the bending section.
- Label the reference wire of the casing separately.
- Pass the wires through the side hole and top hole of the bracket.
- Fix the coil with only 2 button head M3×6 screws. Longer screws will damage the coil.
- The bracket has ten positions at 1 mm steps. Start with one that holds the tip higher.
- Fix the bracket with 4 button head M3×8 screws and 2 countersunk M3×10 screws.
- With the power off, first check that the spring raises the stylus reliably.

@@ch s7 B | Tray | Tray | s7

@@meta PhysiClaw manual, pages 53–57

- Place the two 230 mm cross members under the frame with their slots facing up.
- As on the assembly drawing, the centrelines of the cross members are about 102.5 and 202.5 mm from the front end.
- Fix the cross members with 4 M5×16 screws and the tray with 4 countersunk M3×8 screws.
- Turn the R1 cut-out to the rear right and insert R3 and R2. Confirm contact with the stop edges, the plug channel, the four corners and the button positions.
- The honeycomb holes of the original tray are fairly large, and small feet can easily drop into them.

@@ch s8 B | Board, camera | Control board, camera and wiring routes | s8

@@meta PhysiClaw manual, pages 58–69

- Fix the board bracket and the tube bracket with 2 countersunk M5×12 screws each.
- Mount M13 with 4 button head M3×10 screws and M3 square nuts.
- Cut about 400 mm of Ø2/4 PTFE tube as an arched support. Wind the three wires around the outside of the tube, and keep some slack even at the farthest point of travel.
- Mount M23 on the right. Fix M28 with a 1/4-20×5/8 inch bolt and a nut of the same thread.
- Align the long side of the camera with the long side of the phone and keep the lens perpendicular to the screen. Start with a lens distance of about 155–180 mm.
- Move the cross-beam away, then check sharpness at all four corners of the screen, reflections and obstructions.

@@ch s9 B | Wiring | Wiring | s9

@@meta PhysiClaw manual, pages 70–74

- Disconnect USB and 12 V first.
- Check the DLC32 V2.1 silkscreen, the TMC2209 pins, standalone STEP/DIR mode, the heatsinks and the current-limit configuration.
- Set the current limit for the actual versions of the motors and drivers. Do not copy the Vref of another board.
- Identify the two phase windings with a multimeter.
- Connect left motor A to Y1 and right motor B to X.
- Connect the camera USB and the board USB to the computer. For the 12 V input, check the 5.5×2.1 plug, the polarity and the actual voltage.

@@ch s10 B | Solenoid | Solenoid and power cut-off measures | s10

- The original design connects the coil to the Spindle power terminals.
- Before powering up, have someone familiar with low-voltage control confirm that the board can switch a 12 V, 0.8 A inductive load and has suitable flyback or clamp protection. Check whether the coil has a built-in diode.
- Parts with polarity must be wired as marked.
- If the protection is unclear, keep the coil disconnected.
- Connect the stylus casing only to a verified station earth point. Do not connect it to the board GND, and do not insert wires into a mains socket. The 12 V, 2 A supply is a reference rating. With two axes and the coil running together, measure peak current, voltage drop and temperature rise.

@@ch duty C | Duty cycle | Use the solenoid only in short pulses | pulse

Page 42 of the ELECALL catalogue gives these data for the EML-0530B: 12 V, 0.8 A, 10% duty cycle, at most 30 seconds per energisation, maximum adjustable stroke 10 mm. The 6 N figure is holding force and cannot be taken as stylus pressure. Taking 100 ms of energisation as an example, a 10% duty cycle means at least 900 ms off by arithmetic. In practice, allow more according to the manufacturer's cycle and the temperature rise. This is not a verified touchscreen parameter. First measure the shortest reliable tap pulse, the peak contact force and the rebound when power is cut. Until these are verified, do not run long presses, continuous serpentine paths or unattended operation.

@@w duty

@@enddock

@@ch stop C | Stop conditions | No customer phones before acceptance

- The base list does not include hard limits, guards, an independent power cut-off on fault or a force measurement system.
- During commissioning of the single machine, keep someone present, the power cut-off within reach and hands away from pinch points.
- Before going live, add the guards, an independent timeout cut-off, fault reset and a risk assessment.
- Do not rely on unplugging USB to stop a device that has its own power supply.
- On binding, lost steps, a stylus that does not rise, an odour, abnormal temperature rise or repeated scratches, cut the power and investigate.

### Geometry check with the power off

Check flatness and raised-stylus clearance at the four corners of the R2 dummy phone. In the first round, measure the centre, the four inset corner points and the midpoints of the four sides. Relative to the original assembly coordinates, the carriage margins on the rails are left 14.55, right 22.95, front 45.95 and rear 5.55 mm. The conservative clearance from the joining parts to the longitudinal rails is only 1.49 mm. These values exclude braking and distortion and must not be entered as machine soft limits. If the wiring touches a rail, the rear margin is too small or the lenses press on the tray, reposition and calibrate again.

### First power-up

- On a dedicated test board, set up the environment from the upstream installation page. Check the software with physiclaw --version and physiclaw doctor.
- physiclaw flash overwrites the firmware of the selected board, so check the serial port and the backup first.
- Use physiclaw testdrive only with no real phone in place, the cross-beam centred, and the wiring and power cut-off measures confirmed.
- With the stylus raised, first check the direction and displacement of X10 and Y10. Then try a single tap on the dummy phone with force measurement in place.
- Do not find zero by hitting the rail ends.
- Recalibrate after moving hardware, losing steps, or changing the phone or the liner.
- There is no need to start the upstream chat application workflow.

@@ch touch C | 45 points | 45-point short-tap test

Use an authorised, known-good standard iPhone 15. Complete the temporary setup and open REX_touch45.html. See touch_guide.txt for details. Make a reference run by hand first, then locate the four corners and the centre that the browser actually displays. The A4 calibration sheet is only for aligning the dummy phone and cannot be applied directly to the page on the phone. Tap points 01–45 in order, confirm each time that the stylus has risen, and leave an interval for cooling. Export the JSON and compare expected positions, actual contacts, repeats and invalid records. Export after every round and read the file back at the station.

@@w touch45

1. Once the temporary setup is complete, open REX_touch45.html in an up-to-date phone browser. If the system file preview does not run scripts, create a new empty folder on the computer and put only this HTML file in it. On a controlled local test network, run python3 -m http.server 8765 from that folder, then open http://COMPUTER_LAN_IP:8765/REX_touch45.html in Safari / Chrome on the phone. After the test, press Ctrl+C on the computer to stop the server. The page does not depend on the internet, read device identifiers or upload results. With the local network method, the computer can see the normal page access log.
2. Fix the phone in place, in portrait and at default zoom. Once the toolbar is stable, tap “Start calibration”. The page only locks the viewport for this round. The operator must still calibrate the stylus tip position separately. Confirm the travel on a dummy screen first, then make short taps at the centres of circles 1 to 45 in order, left to right and top to bottom. Raise the stylus when finished. The web page does not control the machine.
3. White means not hit, green means first hit, yellow means repeated, and the number in the circle is the count of valid taps. Press and release must both be inside the same circle, last at most 450 ms, and stay within 8 CSS pixels of the press point. Multi-touch, off-centre taps, slides, long presses and cancellations are listed separately as invalid. These thresholds are trial settings.
4. With the machine stopped and the stylus raised, tap “Copy” or “Export” to save the JSON. Confirm that it is saved at the station before clearing the phone. If copying is restricted, use export. cells holds the centre and count of each cell, first_event starts at 1, and events holds the events actually received. Compare them one by one with the expected order. If no event arrives, the page cannot tell a missed touch from a wrong landing point or a tap that was never made.
5. Stop the test if the page goes to the background, the orientation changes or the viewport changes. A round with invalidated set to true is void as a whole. Refreshing and system gestures cannot be fully disabled, and a refresh loses the records. Recalibrate after changing the device, moving the fixture or restoring the page. 45/45 only represents sampled coverage of the visible web page area in this run. It does not cover edges, continuous strokes, multi-touch or a pass for the whole phone, and must not trigger automatic release.

@@ch gate C | Thresholds | First-round thresholds and cycle time

Load and unload the same known-good phone 10 times, with 45 points each time, and record the 450 planned taps. The target for every round is all 45 targets received in the right order, with no false touches, no scratches and no abnormal temperature rise. If the target is missed, first check the stylus tip, earthing, belts, flatness and calibration, then run a blind test against phones with known faults. The web page covers only the visible sample points. It cannot prove that edges, multi-touch, continuous contact or other functions pass.

@@w takt

Keep the report outside the phone, and recheck the device number, the authorisation and how the eSIM was handled. Clear the temporary setup following the company procedure, and check that the same phone is back at the welcome page. Route locked phones, enterprise management restrictions, phones that cannot be tested and missing evidence separately. It is advisable to record manual seconds, station occupancy, retest rate and reasons for rework. At 120 phones per day, 8 hours and 80% effective utilisation, a single station has about 192 seconds per phone on average, and less above 120 phones. Measure the real cycle time before deciding how many stations to replicate.

@@ch buy D | Budget | Three purchasing routes

The first machine includes metric hex keys and two spare motor cables. For M01–M57 the reference cost in China is ¥1,048, and the French route is about €972.55, of which €281 is the budget for eight items awaiting quotes and €16.69 is the import estimate for three items. The first figure combines the reference prices of the source list. The second includes brand-name rails and small custom batches, with different brands, tax bases and packaging. Neither includes international shipping, import duties and taxes, small-order surcharges or labour.

@@w routes

Buy the M15 power supply with EU plug and the M16 close-focus camera in France, and the other parts of the first machine in one combined order in China. The total is ¥798 plus €81.27. At the reference rate of 7.1757 on 18 December 2026, this is about €192.48. If R1–R3 are also printed and bought in China, add ¥79, for a total of about €203.49. Materials already in stock for the trial fit can be left out. Borrow M58–M62 and R4–R5 at first. Budget the computer, the electrical protection of the fixture and the commissioning instruments separately, according to what is already available. Confirm quotes, stock, delivery, taxes and fees before payment.

### Checks before ordering

**Extrusions and rails.** M01–M04 use 20 series, slot 6. Send the supplier the extrusion machining drawing and confirm the slots, core holes and nuts, especially for the thin 1020. The two 345 mm long sides each have four Ø6.6 through holes with flat-bottomed counterbores, Ø11 and 6.8 mm deep. The two 190 mm short sides each have two holes at both ends, tapped M6 to a depth of 12 mm. The single 185 mm piece is only cut to length. The two 230 mm pieces each have two Ø5.5 through holes drilled with their centres 10 mm from the ends. Deburr and remove chips before assembly.

**Order M06–M08 as a complete set.** The two 240 mm longitudinal rails each have 12 holes at 20 mm pitch, with the first and last holes 10 mm from the end faces. The single 150 mm cross rail has 7 holes at 20 mm pitch, with the first and last holes 15 mm from the end faces. Each rail carries one long MGN9H carriage with four M3 holes spaced 15×16 mm. Prefer a matched, preassembled set of one brand. If the supplier offers an 8-hole cross rail or other hole positions, recheck the screws and slot positions first. MGN12 and MGN9C both require changes to the drawings.

**Transmission and small hardware.** M09 is two GT2 20-tooth drive pulleys, bore Ø5, belt width 6 mm. M10 is ten smooth idlers and M11 is two toothed idlers, with bearing bore Ø5, thickness 8.5 mm including flanges and outer diameter 18 mm. The Ø5 of M41 and M42 is the plain shoulder diameter, and the end has an M4 thread. The target sizes of the M46 and M47 square nuts are 5.5×5.5×2.4 and 7×7×3.2 mm. Try any substitute in the slot first. The M22 motor plate is a flat plate. The M23 camera angle bracket is counted separately.

**Stylus tip and camera.** For M20, choose the 12 V version of the ELECALL EML-0530B. First request a dimensioned drawing showing the 2×M3 side holes at 15 mm centres and the M3 external thread on the rod end. M25 needs an M3 internal thread and a conductive fabric tip 7 mm in diameter, with an outer diameter of 8.5 mm and a height of 12.5 mm. Trial-fit the two parts together first. For M16, choose the EMEET Piko+ E3142 with 10 cm close focus, and confirm that it includes a 1/4-20 base hole and a USB data cable. M13 also needs a data cable. If M19 already comes with matching cables, M17 can be dropped.

@@ch bom D | Parts list | 62 parts with prices in both places

@@w bom

@@ch make D | Machining | Who prints and who machines

**Base parts M05.** 02_PA12/STEP holds 9 models, 11 parts in total: 2 front idler mounts, 2 motor-side idler mounts, 1 left and 1 right XY joining part, and 1 each of the belt clamp, solenoid bracket, phone tray, control board bracket and guide tube bracket. Count the parts by the x1 or x2 in the file name. Send the STEP files and specify black PA12, SLS or MJF, millimetres, 100% size and powder removal. Check the square nut slots and side holes. The STL files are only a backup, so do not order both formats. The first machine does not require buying a printer.

@@w printed

### Aluminium parts and rubber feet

@@w metal

@@w quote

@@ch files D | Files | Drawings and files

@@w gantryfiles

Give 02_PA12 only to the nylon printing supplier. 03_Metal contains the extrusion machining drawings and the alternative machining files for four purchased parts. 04_REX is for the trial fit and phone tests. 05_Check contains the check report and the offline recalculation script. The upstream 80-page assembly manual and the complete-machine STEP are large, so get them from the original PhysiClaw site.

See the [phone test station report](https://zhaoyang.fr/guides/phone-automation/en/), [upstream sourcing](https://docs.physiclaw.ai/en/hardware/sourcing-guide/), [illustrated assembly](https://docs.physiclaw.ai/en/hardware/manual/), [full assembly video](https://www.bilibili.com/video/BV1b7av68E77/), [software installation](https://docs.physiclaw.ai/en/set-up/install/) and [firmware commissioning](https://docs.physiclaw.ai/en/set-up/firmware/).

References: [ELECALL data table, page 42](https://ae-pic-a1.aliexpress-media.com/kf/Se38f8a565a45466c8bcb884bbc01114cd.pdf#page=42), [Apple body specifications](https://support.apple.com/fr-fr/111831), [EMEET close-focus specifications](https://emeet.com/pages/piko-specs) and [European Central Bank exchange rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-cny.en.html).

[PhysiClaw](https://github.com/physiclaw/PhysiClaw) © 2026 Qiao Qian. The open-source hardware, the manual and the derived models keep their attribution under the MIT terms; see the supplied LICENSE. REX trial-fit version 1.0, 2026-12-20. Numerical checks are complete. Nothing has been machined, powered up or verified with a real phone.
