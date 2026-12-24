export const ui = { and: ' and ', play: 'Play', pause: 'Pause', timeline: 'Time', view: 'View', views: { oblique: 'Angled', plan: 'Above', driver: 'Driver' } };
export const scenes = {
  prio: {
    title: 'Who goes first at a junction',
    controls: {
      sign: { label: 'Sign facing the blue car', options: { none: 'No sign', AB1: 'Priority to the right', AB4: 'STOP', AB3a: 'Give way', AB2: 'You have priority at this junction', AB6: 'Priority road' } },
      turn: { label: 'The blue car goes', options: { s: 'Straight on', l: 'Left', r: 'Right' } },
      extra: { label: 'Who else is coming', options: { none: 'Nobody', facing: 'Oncoming car turning left', four: 'Cars from all four sides', urgent: 'Ambulance' } },
    },
    labels: { wave: 'You wave car C through',  me: 'You', A: 'Car A', B: 'Car B', C: 'Car C', U: 'Ambulance' },
    mid: { me: 'you', A: 'car A', B: 'car B', C: 'car C', U: 'the ambulance' },
    read: { free: '{x}: nobody to wait for', wait_right: '{x}: give{s} way to {y}, on the right', wait_stop: '{x}: stop{s} fully, then give{s} way to {y}', wait_yield: '{x}: give{s} way to {y}', wait_left: '{x}: turning left, give{s} way to {y} opposite', wait_urgent: '{x}: let{s} {y} through', wait_tram: '{x}: give{s} way to the tram', blocked: 'Nobody has priority: you wave car C through', wait_park: '{x}: leaving the car park, give{s} way to {y}' },
  },
  gauche: {
    title: 'Both turning left',
    controls: { style: { label: 'On the road', options: { fr: 'No guide lines', ind: 'Curved dashes' } }, extra: { label: 'Also oncoming', options: { none: 'Nobody else', straight: 'A car going straight on' } } },
    labels: { me: 'You', B: 'Car B', A: 'Car A' },
    read: { fr: 'Pass behind the other car, then turn', ind: 'Turn in front of the other car', straight: '{x} goes straight on, so both left-turners wait' },
  },
  rond: {
    title: 'Roundabout',
    controls: { exit: { label: 'You are going', options: { right: 'First exit', ahead: 'Straight on', left: 'Left', back: 'U-turn' } }, kind: { label: 'Sign at the entry', options: { gira: 'Circling arrows and give way', place: 'None' } } },
    labels: { me: 'You', A: 'Car A' },
    read: { gira: '{x} is on the roundabout: you wait', place: 'No roundabout sign: you come from the right, {x} gives way', lane_right: 'Outer lane, by the kerb', lane_ahead: 'Outer lane, by the kerb', lane_left: 'Inner lane allowed, move out before your exit', lane_back: 'Inner lane allowed, move out before your exit', lamp_l: 'Left indicator', lamp_r: 'Right indicator', lamp_none: 'No indicator' },
  },
  doubler: {
    title: 'Overtaking',
    controls: { target: { label: 'In front of you', options: { velo: 'Bicycle', auto: 'Car', tract: 'Tractor' } }, line: { label: 'Centre line', options: { dash: 'Broken', solid: 'Solid', mixed: 'Broken on your side', mixedno: 'Solid on your side' } }, place: { label: 'Where', options: { out: 'Open road', town: 'In town' } } },
    labels: { me: 'You', velo: 'Bicycle', auto: 'Car B', tract: 'Tractor', C: 'Oncoming car', gap: '{m} m' },
    read: { yes_dash: 'Allowed once nothing is coming', yes_mixed: 'Allowed. Be back before the dashes end', yes_straddle: 'For a bicycle you may straddle the solid line, not cross it entirely', no_solid: 'Solid line: stay behind', no_mixedno: 'Solid on your side: stay behind', room: 'Leave at least {m} m to the side' },
  },
  agent: {
    title: 'Police hand signals',
    controls: { pose: { label: 'The officer', options: { side: 'Side-on to you', front: 'Facing you', back: 'Back to you', up: 'One arm raised' } } },
    labels: { me: 'You', A: 'Car A', cop: 'Officer' },
    read: { side: 'You go, even on a red light', front: 'You stop', back: 'You stop', up: 'Everyone stops. As with an amber light, carry on if you cannot stop safely' },
  },
  zone: {
    title: 'Where a speed limit starts and ends', controls: {}, labels: { me: 'You' },
    read: { now: 'Limit here', why_start: 'Ordinary road outside town', why_town: 'Red-edged place name: you are in town, 50 without any number', why_z30: 'Zone sign: applies until the end-of-zone sign', why_z30end: 'Out of the 30 zone, still in town', why_out: 'Place name crossed out: out of town', why_b70: 'Single speed sign: applies up to the next junction', cut: 'Past the junction, the 70 no longer applies' },
  },
  pieton: {
    title: 'Pedestrians, buses, bicycles',
    controls: { who: { label: 'You meet', options: { walker: 'Pedestrian', child: 'Child', bus: 'Bus', velo: 'Bicycle' } } },
    labels: { me: 'You', walker: 'Pedestrian', child: 'Child', bus: 'Bus', velo: 'Bicycle', ball: 'Ball', hidden: 'Child, hidden from you' },
    read: {
      walker: 'Someone clearly means to cross: you stop', child: 'A ball rolls out from behind the van: a child may follow', bus: 'In town a bus indicating to leave its stop goes first', velo: 'The cyclist going straight on goes first',
      slow: 'Slowing down, {v} km/h', stop: 'Stop before the crossing', wait: 'Wait until they are across', go: 'They are across, now go',
      c_look: 'You cannot see the child yet, {v} km/h', c_ball: 'Braking as soon as the ball appears, {v} km/h', c_wait: 'Stay stopped until the child is off the road', c_go: 'The child is across, move off gently', late: 'Braking only on seeing the child: {a} m left, {b} m needed to stop',
      b_slow: 'Slowing down, {v} km/h', b_stop: 'Stop for a moment and let it out', b_go: 'Follow it',
      v_look: 'Right-hand mirror first, then over your shoulder', v_wait: 'Stop short of the cycle lane until the bicycle has passed', v_go: 'It has passed, now turn',
      fine_p: 'Not giving way: €{f}, {p} points off', fine: 'Not giving way: €{f}, no points off',
    },
  },
  garer: {
    title: 'Where you cannot stop', controls: {}, labels: { me: 'Hold and drag', drag: 'Drag the blue car along the kerb' },
    read: { free: 'Parking allowed', bay: 'Marked bay: parking allowed', gate: 'Garage entrance: no parking', yellow: 'Broken yellow line: no parking, a brief stop is allowed', before: '5 m before a crossing: not even a brief stop', cross: 'On the crossing: not even a brief stop', hydrant: 'By a fire hydrant: not even a brief stop', bus: 'Yellow zigzag at a bus stop: not even a brief stop', corner: 'Right at the corner, blocking the view: dangerous parking', no: 'Red cross sign: not even a brief stop', fine: '€{f} fine, no points off', fine_p: '€{f} fine, {p} points off' },
  },
  inser: {
    title: 'Joining a motorway', controls: { how: { label: 'On the slip road', options: { fast: 'Speed up to match traffic', slow: 'Stay at 60 km/h' } } },
    labels: { me: 'You', mev: 'You {v}', other: '110' },
    read: { fast: 'Same speed: slip into the gap behind', slow: 'Traffic is 50 faster: no gap, you end up stopped at the end', speed: 'Your speed {v} km/h' },
  },
  ecart: {
    title: 'Two seconds', controls: { speed: { label: 'Speed' }, gap: { label: 'Between you and the car ahead', options: { 0: 'Less than one line', 1: 'One line', 2: 'Two lines' } } },
    labels: { me: 'You', A: 'Car ahead', g: '{m} m, {t} s' },
    read: { ok: '{t} s: enough. The minimum is {need} m', short: '{t} s: too close. The minimum is {need} m' },
  },
  arreter: {
    title: 'Stopping distance', controls: { speed: { label: 'Speed' }, road: { label: 'Road', options: { dry: 'Dry', wet: 'Wet' } }, react: { label: 'Reaction', options: { 1: '1 s', 2: '2 s' } } },
    labels: { x: '{m} m short of stopping', me: 'You', D: '{m} m', drag: 'Drag the broken-down car left or right', r: 'Reaction {m} m', k: 'Braking {m} m' },
    read: { sum: 'Reaction {r} m + braking {k} m = {all} m', ok: 'Stopped with {left} m to spare', hit: 'Collision, still doing {hit} km/h' },
  },
  angle: {
    title: 'Blind spots', controls: { who: { label: 'You drive', options: { car: 'A car', lorry: 'A lorry' } } },
    labels: { me: 'You', lorry: 'Lorry', moto: 'Motorbike', velo: 'Bicycle', drag: 'Drag the two-wheeler' },
    read: { c_blind: 'Blind spot: not in any mirror, turn your head', c_mirror: 'Visible in the mirror', c_window: 'Visible directly', c_edge: 'At the edge of the mirror, about to disappear', l_blind: 'The driver cannot see it', l_mirror: 'In a mirror, but tiny', l_window: 'The driver sees it directly', l_edge: 'At the edge of a mirror, about to disappear' },
  },
  feux: {
    title: 'Which lights at night', controls: { lamp: { label: 'Your lights', options: { pos: 'Sidelights', cro: 'Dipped headlights', rou: 'Main beam' } }, who: { label: 'Person by the road', options: { dark: 'Dark clothes', vest: 'Reflective vest' } }, meet: { label: 'Oncoming', options: { none: 'None', car: 'One car' } } },
    labels: { me: 'You', p: '{m} m', n: '{m} m', drag: 'Drag the pedestrian left or right' },
    read: { lamp_pos: 'Sidelights do not light the road, they only show where you are', lamp_cro: 'Dipped headlights: light at least 30 m', lamp_rou: 'Main beam: lights at least 100 m', glare: 'You are dazzling the other driver: dip your lights', p_none: 'You cannot see the pedestrian', p_lit: 'The pedestrian is in your lights', p_dark: 'The pedestrian is still beyond your lights', p_vest: 'The reflective strips shine from far away' },
  },
  panne: {
    title: 'Broken down', controls: { place: { label: 'Broken down on', options: { autoroute: 'A motorway', route: 'A country road' } } },
    labels: { me: 'You', pass: 'Passenger', phone: 'Emergency phone', arrow: 'Arrow to the nearest phone', tri: 'Triangle', back: '{m} m' },
    read: {
      a_pull: 'Pull over to the far right of the hard shoulder', a_hazard: 'Stop, hazard lights on', a_vest: 'Put your vest on before you get out', a_out: 'Everyone gets out on the right, away from traffic', a_over: 'Climb over the barrier and stay behind it', a_walk: 'Walk behind the barrier to an orange phone, one every 2 km', a_call: 'It connects straight to the rescue service, who know where you are', a_no: 'On the hard shoulder you do not need the triangle',
      r_pull: 'Stop as far right as you can', r_hazard: 'Stop, hazard lights on', r_vest: 'Put your vest on before you get out', r_out: 'Everyone gets out on the right', r_carry: 'Walk back with the triangle, {m} m so far', r_place: 'Put it at least {b} m behind the car so others see it early', r_away: 'Wait off the road, away from the traffic', r_why: 'Your car blocks the lane, so the triangle is needed, unless placing it puts you in danger',
    },
  },
};
