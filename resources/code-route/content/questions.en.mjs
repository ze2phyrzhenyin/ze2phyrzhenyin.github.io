// English translation of the 78 questions in questions.mjs, made from the French. id: [[question, answers…], explanation]
export default {
  // 1 junctions
  'prio-1': [['At this junction, I am going straight on:', 'I go before the vehicle coming from the right', 'I give way to the vehicle coming from the right', 'I give way on the right and on the left'], 'No sign and no lights: priority to the right. The vehicle coming from the left gives way to me.'],
  'prio-2': [['At this sign, if no vehicle is coming:', 'I may go through at walking pace, without stopping', 'I come to a full stop', '| The stop must last at least three seconds:', 'O', 'N'], 'The wheels stop turning at the edge of the carriageway, even if the road is empty. The law sets no length of time.'],
  'prio-3': [['I am on a priority road. A SAMU ambulance is coming, with blue lights and siren on:', 'I go, I have priority', 'I give way to it'], 'A priority emergency vehicle using its lights and siren goes before everyone, even before those on a priority road.'],
  'prio-4': [['I am leaving a private car park and want to join the street. I give way:', 'only to vehicles coming from the right', 'only to vehicles coming from the left', 'to all vehicles, from the right and from the left'], 'Anyone leaving a car park, a private drive or a dirt track gives way to everyone. Priority to the right does not work in their favour.'],
  // 2 turning left
  'gauche-1': [['I am turning left. I give way to the oncoming vehicle going straight on:', 'O', 'N', '| I also give way to an oncoming vehicle turning right into the same street:', 'O', 'N'], 'A driver turning left cuts across the path of oncoming vehicles, whether they go straight on or turn right.'],
  'gauche-2': [['The oncoming vehicle and I are both turning left. With this road marking, I pass:', 'in front of the oncoming vehicle', 'behind the oncoming vehicle'], 'The curved dashes guide each car in front of the other. Without this marking, the cars go round behind each other.'],
  'gauche-3': [['On a two-way road with two lanes, before turning left, I position myself:', 'close to the centre line, without crossing it', 'at the right-hand edge', 'astride the centre line'], 'I keep to the left without encroaching on the oncoming lane. In a one-way street, I may go right up to the left edge.'],
  // 3 roundabouts
  'rond-1': [['Before entering this roundabout, I give way to vehicles:', 'coming from the left, already on the roundabout', 'coming from the right'], 'The triangular sign with circling arrows announces a roundabout: vehicles already on it have priority.'],
  'rond-2': [['No sign announces this round junction. The vehicle already going round:', 'goes before me', 'gives way to me'], 'Without a sign, priority to the right applies. For the driver going round, I am coming from the right.'],
  'rond-3': [['I am going straight on at this roundabout. I put on my right indicator:', 'before entering', 'after passing the exit before mine', 'never'], 'Too early, it makes others think I am leaving sooner. I put it on once the previous exit is behind me.'],
  // 4 police and lights
  'agent-1': [['The officer is side-on to me. The light is red:', 'I stop', 'I go'], 'The officer’s orders come before lights, signs and priority rules. Side-on, the officer is letting me through.'],
  'agent-2': [['The officer raises one arm. The order to stop applies to:', 'only the vehicles the officer is looking at', 'all road users', '| If I can no longer stop safely, I go through:', 'O', 'N'], 'A raised arm works like an amber light: everyone stops, except those who are already too close.'],
  'agent-3': [['The light is flashing amber. This sign is fixed below it:', 'I take no notice of the sign', 'I give way on the right and on the left'], 'A light that is flashing amber or switched off no longer decides who goes first. The sign does.'],
  // 5 speed limits
  'zone-1': [['From this sign on, unless otherwise indicated, the maximum speed is:', '30 km/h', '50 km/h', '70 km/h'], 'The place name on a white background with a red edge marks the start of the built-up area: 50 km/h, even with no figure.'],
  'zone-2': [['I am still in a built-up area. After this sign, the maximum speed is:', '30 km/h', '50 km/h', '80 km/h'], 'This sign ends the 30 zone. The built-up area continues, so the limit is 50 km/h again.'],
  'zone-3': [['It is raining. On a motorway, the maximum speed is:', '110 km/h', '130 km/h', '| On a two-way road limited to 80 km/h, it is:', '70 km/h', '80 km/h'], 'In rain, 130 becomes 110, 110 becomes 100 and 90 becomes 80. The limits of 80 and 50 do not change.'],
  'zone-4': [['In fog, I can see less than 50 metres ahead. On a motorway, I do not go over:', '50 km/h', '80 km/h', '110 km/h'], 'With visibility below 50 metres, the limit is 50 km/h everywhere, motorways included.'],
  // 6 pedestrians
  'pieton-1': [['At the edge of the pavement, this pedestrian shows that they want to cross. I stop to let them cross:', 'O', 'N'], 'I give way to a pedestrian who has started to cross and to one who clearly shows the intention to cross.'],
  'pieton-2': [['In a built-up area, this bus puts on its indicator to leave the stop:', 'I slow down and stop if necessary', 'I speed up to get past first', 'I sound the horn and keep my speed'], 'In town, you let a bus pull out when it signals that it is leaving a stop.'],
  'pieton-3': [['I am about to turn right. I check:', 'the right-hand outside mirror', 'the blind spot on the right, by turning my head', 'the left-hand outside mirror'], 'A cyclist going straight on comes up on the right, where the mirror does not show everything.'],
  'pieton-4': [['A ball is rolling across the road:', 'I brake and get ready to stop', 'I steer round the ball without slowing down', 'I sound the horn and keep my speed'], 'Behind the ball there is often a child, hidden by the parked cars.'],
  'pieton-5': [['In this zone, the maximum speed is:', '20 km/h', '30 km/h', '| Pedestrians may walk on the carriageway:', 'O', 'N'], 'In a shared zone, pedestrians walk on the carriageway and have priority. Vehicles go no faster than 20 km/h.'],
  // 7 stopping and parking
  'garer-1': [['I may stop here to drop off a passenger:', 'O', 'N'], 'Stopping is forbidden on a pedestrian crossing and on the 5 metres before it: my car would hide the pedestrians.'],
  'garer-2': [['Along this broken yellow line, I may stop:', 'O', 'N', '| I may park:', 'O', 'N'], 'Broken yellow line: a brief stop is allowed, parking is forbidden. Solid yellow line: both are forbidden.'],
  'garer-3': [['After this sign, stopping is:', 'allowed', 'forbidden', '| The ban applies:', 'to both sides of the street', 'to the side where the sign stands'], 'The cross forbids both stopping and parking. A single bar forbids only parking. The effect ends at the next junction.'],
  // 8 overtaking
  'doubler-1': [['The road is clear. To overtake this cyclist, I may straddle the solid line:', 'O', 'N', '| Outside built-up areas, I leave a gap of at least:', '1 metre', '1.50 metres'], 'Straddling the line to overtake a cyclist is allowed if you can see far enough. Crossing it entirely is not. 1 metre in town, 1.50 metres elsewhere.'],
  'doubler-2': [['If the opposite lane is clear, I may overtake this vehicle:', 'O', 'N', '| I must be back on my side before the broken line ends:', 'O', 'N'], 'Only the line nearest to me counts. It is broken, so I may cross it, and I come back before it becomes solid.'],
  'doubler-3': [['Before overtaking, I check:', 'that I will be able to move back in without getting in anyone’s way', 'that nobody has started to overtake me', 'that the vehicle in front of me is driving at the maximum speed allowed'], 'I must also be going clearly faster than that vehicle, so that the overtaking is short.'],
  'doubler-4': [['After this sign, I may overtake:', 'a car', 'a motorcycle', 'a tractor'], 'The ban covers motor vehicles, except two-wheelers without a sidecar. I may also overtake a cyclist.'],
  // 9 motorway
  'inser-1': [['On the acceleration lane:', 'I match my speed to that of the vehicles on the motorway', 'I stay at 50 km/h to the end', '| The vehicles on the motorway must give way to me:', 'O', 'N'], 'I am the one who gives way. At the same speed as them, an ordinary gap is enough to move in.'],
  'inser-2': [['On a motorway, I have just passed my exit:', 'I reverse along the hard shoulder', 'I carry on to the next exit', 'I make a U-turn across the central reservation'], 'Reversing and U-turns are forbidden, including on slip roads.'],
  'inser-3': [['On a three-lane motorway, the right-hand lane is clear. I drive:', 'in the middle lane', 'in the right-hand lane', 'in the lane of my choice'], 'The lanes to the left are for overtaking. Once I have overtaken, I go back to the right.'],
  // 10 following distance
  'ecart-1': [['I am driving at 130 km/h. Between the vehicle ahead and me, I can see only one of the lines on the right. This distance is enough:', 'O', 'N'], 'You need to see at least two lines: 39 + 13 + 39 = 91 metres. One line leaves little more than a second.'],
  'ecart-2': [['At 90 km/h, the minimum safe distance is about:', '25 metres', '50 metres', '90 metres'], 'Two seconds at 90 km/h make 50 metres. In your head: 9 × 6 = 54.'],
  'ecart-3': [['The safe distance is the distance covered in at least:', 'one second', 'two seconds', '| It gets longer as my speed goes up:', 'O', 'N'], 'The time stays the same and the distance changes: 28 metres at 50 km/h, 72 metres at 130 km/h.'],
  // 11 stopping distance
  'arreter-1': [['At 50 km/h, in one second I cover about:', '5 metres', '14 metres', '25 metres'], 'This is the reaction distance, before braking begins. In your head: 5 × 3 = 15.'],
  'arreter-2': [['If my speed doubles, my braking distance is:', 'the same', 'twice as long', 'four times as long'], 'Braking depends on the square of the speed. The reaction distance only doubles.'],
  'arreter-3': [['The stopping distance includes:', 'the distance covered during the reaction time', 'the braking distance', 'the safe distance'], 'Stopping distance = reaction + braking. The safe distance is the space left between you and the vehicle in front.'],
  'arreter-4': [['On a wet road, the braking distance is about:', 'shorter', 'the same', 'twice as long'], 'The tyres have less grip. The reaction distance does not change.'],
  // 12 blind spots
  'angle-1': [['I want to move into the left-hand lane. My mirrors show nobody:', 'I put on my indicator and change lane', 'I turn my head to check the blind spot, then change lane'], 'A motorbike level with me may not appear in any mirror.'],
  'angle-2': [['This cyclist has stopped to the right of the cab. The lorry driver can see the cyclist:', 'O', 'N'], 'To the right of the cab is one of a lorry’s four blind spots.'],
  'angle-3': [['In front of me, a lorry has its right indicator on at the red light:', 'I stop to its right', 'I stay behind it'], 'To turn, it swings out and its trailer cuts the corner. Nobody should be between the lorry and the pavement.'],
  // 13 lights
  'feux-1': [['Dipped headlights light the road for at least:', '30 metres', '70 metres', '100 metres'], '30 metres for dipped headlights, 100 metres for main beam.'],
  'feux-2': [['I am driving on main beam. A vehicle is coming towards me:', 'I stay on main beam', 'I switch to dipped headlights', 'I switch to sidelights'], 'Main beam dazzles. Sidelights do not light the road.'],
  'feux-3': [['By day, in heavy rain, I may switch on:', 'dipped headlights', 'front fog lights', 'rear fog lights'], 'Rear fog lights are for fog and snow. In rain they dazzle.'],
  // 14 breakdown
  'panne-1': [['Broken down on a motorway, the passengers:', 'stay seated with their belts on', 'get out on the right and go behind the barrier'], 'The hard shoulder is dangerous. Wait for help on the other side of the barrier.'],
  'panne-2': [['My car is stopped on the hard shoulder. I must go and place the triangle:', 'O', 'N'], 'Walking along the lanes puts my life in danger. I do not place the triangle when it is dangerous, and on a motorway it is.'],
  'panne-3': [['On an ordinary road, I place the triangle behind my car, at a distance of at least:', '10 metres', '30 metres', '100 metres'], 'At least 30 metres, where it can be seen from far away. I put my vest on first.'],
  'panne-4': [['I am on a level crossing and the barriers close in front of me and behind me:', 'I get out and wait beside it', 'I drive forward, even if I break the barrier', 'I sound the horn'], 'The barriers are made to give way. The track must be cleared at once.'],
  // 15 alcohol
  'alcool-1': [['I have had my licence for five years. I am committing an offence from:', '0.2 g of alcohol per litre of blood', '0.5 g of alcohol per litre of blood', '0.8 g of alcohol per litre of blood'], 'The offence begins at exactly 0.5 g, with no need to go over it. From 0.8 g it is a criminal offence (délit).'],
  'alcool-2': [['0.50 g of alcohol per litre of blood corresponds, in breath, to:', '0.10 mg per litre', '0.25 mg per litre', '0.50 mg per litre'], 'The figure is halved and the unit changes: grams in blood, milligrams in breath.'],
  'alcool-3': [['On a probationary licence, I drink one glass of wine. I may drive straight afterwards:', 'O', 'N'], 'The limit is 0.2 g, and a single glass is enough to reach it. Six points off, which is the whole licence in the first year.'],
  'alcool-4': [['What brings the alcohol level down:', 'a coffee', 'a cold shower', 'time'], 'The body gets rid of 0.10 to 0.15 g per hour. Nothing works faster.'],
  'alcool-5': [['A medicine box is marked “Niveau 2” (level 2). Before driving:', 'I read the leaflet, that is enough', 'I ask a doctor or a pharmacist for advice', 'I do not drive in any case'], 'Level 1: read the leaflet. Level 2: ask a health professional for advice. Level 3: do not drive.'],
  // 16 tiredness
  'fatigue-1': [['I am yawning and my eyelids are heavy:', 'I open the window and carry on', 'I stop in a safe place and sleep for a while', 'I turn up the radio'], 'These are signs of drowsiness, and only sleep deals with it. For tiredness, a break is enough.'],
  'fatigue-2': [['At the wheel, I look at a message on my phone, which I am holding. This is allowed if I am driving slowly:', 'O', 'N'], 'Holding your phone while driving is forbidden at any speed: 135 euros and 3 points.'],
  'fatigue-3': [['To make a phone call while driving, I may use:', 'an earpiece', 'the car’s speakers', 'headphones'], 'Nothing in the ears except a hearing aid. The built-in system is allowed, but it distracts just as much.'],
  // 17 passengers
  'passagers-1': [['In the back, a 12-year-old passenger has not fastened their seat belt. The fine is for:', 'the passenger', 'the driver'], 'The driver is responsible for passengers under 18. An adult pays their own fine.'],
  'passagers-2': [['I am fitting a baby in a rear-facing seat in the front. The passenger airbag:', 'stays on', 'must be switched off'], 'If it went off, the airbag would throw the seat and the child.'],
  'passagers-3': [['As a general rule, a 7-year-old child travels:', 'in the front', 'in the back', '| The child sits in a seat or on a booster suited to their height:', 'O', 'N'], 'Up to age 10: in the back and in a suitable seat, apart from the exceptions in the Code.'],
  // 18 the car
  'voiture-1': [['The minimum tread depth of a tyre is:', '1 mm', '1.6 mm', '3 mm'], 'The wear indicators at the bottom of the grooves have this height.'],
  'voiture-2': [['This warning light comes on while I am driving:', 'I stop as soon as possible and switch off the engine', 'I finish my trip, then go to the garage', 'I drive more slowly'], 'Red: danger. Without oil pressure, the engine is destroyed in a short time.'],
  'voiture-3': [['I check the tyre pressure:', 'when the tyres are cold', 'right after a long trip', '| I do it at least:', 'once a month', 'once a year'], 'A warm tyre reads about 0.3 bar too high. Never let air out of a warm tyre.'],
  'voiture-4': [['This dashboard light is on. I am using:', 'dipped headlights', 'front fog lights', 'main beam'], 'Blue is kept for main beam. Dipped headlights have a green light.'],
  // 19 loads
  'charge-1': [['At the back of the vehicle, the load may stick out by:', '1 metre at most', '3 metres at most', '| It may stick out at the front:', 'O', 'N'], '3 metres at most behind the end of the vehicle, nothing in front.'],
  'charge-2': [['PTAC (maximum authorised mass) of the car: 1,800 kg. PTAC of the trailer: 1,500 kg. The B licence is enough:', 'O', 'N'], '1,800 + 1,500 = 3,300 kg. The B licence covers up to 3,500 kg for the two together when the trailer is over 750 kg.'],
  'charge-3': [['I put the heaviest luggage:', 'at the bottom of the boot, against the seat back', 'on the rear parcel shelf', 'in the roof box'], 'The lower the weight and the closer to the centre, the more stable the car. An object left behind your head flies forward when you brake.'],
  // 20 environment
  'ecologie-1': [['To use less fuel:', 'I change up early', 'I come off the accelerator as soon as I see a red light in the distance', 'I accelerate hard, then brake'], 'A steady speed and thinking ahead save about 15% of fuel.'],
  'ecologie-2': [['The equipment that holds the speed I have chosen without my pressing the accelerator is:', 'cruise control (régulateur)', 'the speed limiter (limiteur)'], 'The limiter keeps me from going over a speed, but I am still the one who accelerates.'],
  'ecologie-3': [['Lane-keeping assistance is on. I may let go of the steering wheel for a few moments:', 'O', 'N'], 'These systems assist, they do not drive. I keep my hands on the wheel and my eyes on the road.'],
  // 21 first aid
  'secours-1': [['I am the first to reach an accident. In which order do I act:', 'help, call, protect', 'protect, call, help', 'call, help, protect'], 'First prevent a second accident, next phone, and last look after the casualties.'],
  'secours-2': [['The casualty is bleeding heavily from the arm:', 'I press directly on the wound', 'I give them something to drink', 'I wash the wound with plenty of water'], 'Direct pressure stops the bleeding. A tourniquet comes only if pressure is not enough.'],
  'secours-3': [['An injured motorcyclist is lying on the ground. I take off their helmet:', 'O', 'N'], 'Moving the head can make a neck injury worse. Leave it to the rescue services.'],
  'secours-4': [['The emergency number that works throughout the European Union is:', '112', '114', '118'], '114 is for people in France who are deaf or hard of hearing. 15, 17 and 18 are the French numbers.'],
  // 22 papers
  'papiers-1': [['On the day I get it, my probationary licence has:', '6 points', '8 points', '12 points'], 'With no offence, you gain 2 points a year for three years, or 3 points a year for two years after accompanied driving.'],
  'papiers-2': [['I am on a probationary licence. On a motorway, in dry weather, I drive at no more than:', '110 km/h', '120 km/h', '130 km/h'], '110 on motorways, 100 on dual carriageways, 80 elsewhere outside built-up areas.'],
  'papiers-3': [['After a minor collision, I send the accident form (constat amiable) to my insurer within:', '2 working days', '5 working days', '30 days'], 'The law guarantees at least five working days. For a theft, the limit may be two working days.'],
  'papiers-4': [['On a probationary licence, I lose 3 points in a single offence. A course is compulsory:', 'O', 'N'], 'I take it within four months of the registered letter, then ask for the fine to be refunded within fifteen working days.'],
};
