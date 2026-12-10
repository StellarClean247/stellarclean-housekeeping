/* part 3: routines, body map, ergonomics, oracle, sources */
var WCATS=[
 {k:'yoga',ic:'☀',n:'Solar Flow',s:'Yoga',d:'Gentle, beginner yoga shaped for bending, reaching and standing all day.',test:function(m){return m.c==='yoga'}},
 {k:'taichi',ic:'☯',n:'Moving Meditation',s:'Tai Chi & Qigong',d:'Slow, flowing movement for balance, breath and calm.',test:function(m){return m.c==='taichi'||m.c==='qigong'}},
 {k:'strength',ic:'✧',n:'Stellar Strength',s:'Pilates & functional strength',d:'Core, hips and back strength for the lifting and carrying you actually do.',test:function(m){return m.c==='pilates'||m.c==='strength'}},
 {k:'reset',ic:'✦',n:'The Housekeeper’s Reset',s:'Stretches, mobility & ergonomics',d:'Before, during and after cleaning: quick, practical and realistic.',test:function(m){return m.c==='reset'}},
 {k:'recovery',ic:'☾',n:'Lunar Recovery',s:'Restorative movement, breathing & rest',d:'Unwind, breathe and let the body settle after a physical day.',test:function(m){return m.c==='recovery'}}];
var WBEFORE=['march','shcircle','wristcircle','handopen','hinge','shallowsq','heelraise','scapsqueeze','shift','anklemob'];
var WDURING=['scrubstretch','neckrelease','crossbody','doorchest','fingerext','calfstretch','backopen'];
var WAFTER=['catcow','child','hipflex','fig4','doorchest','calfstretch','neckrelease','legschair','diaph'];
var WAREAS={jaw:'Jaw',neck:'Neck',shoulders:'Shoulders',upperback:'Upper back',lowerback:'Lower back',elbows:'Elbows',wrists:'Wrists',hands:'Hands and fingers',hips:'Hips',glutes:'Glutes',knees:'Knees',calves:'Calves',ankles:'Ankles',feet:'Feet'};
/* routines: [id,name,mins,when,tagline,[moves]] when: b=before d=during a=after r=rest/recovery */
var WR=[
 ['rise','Rise & Shine',7,'b','Dynamic yoga and mobility',['mountain','crescent','catcow','fold','w1','twist','child']],
 ['ground','Ground Before the Grime',5,'b','Five-minute morning tai chi',['tc_open','shift','cloud','ball','tc_close']],
 ['broom','Before the Broom',5,'b','Full-body warm-up',['march','shcircle','wristcircle','handopen','hinge','shallowsq','heelraise','scapsqueeze','shift','anklemob']],
 ['bath','Between the Bathrooms',2,'d','Wrist and shoulder mobility',['wristcircle','shcircle','scapsqueeze','backopen']],
 ['houses','Between-Houses Reset',5,'d','Gentle standing qigong you can do beside your car',['tc_open','armswing','heavens','ball','diaph']],
 ['hips','The Housekeeper’s Hips',10,'a','Yoga and hip mobility',['fig4','lowlunge','butterfly','triangle','hipflex','clam','bridge']],
 ['core','The Housekeeper’s Core',15,'r','Pilates core work',['latbreath','pelvtilt','heelslide','deadbug','birddog','bridge','sideleg','mermaid']],
 ['built','Built for the Broom',15,'r','Functional strengthening',['hinge','chairsquat','bridge','bandrow','wallpush','heelraise','standside','balance']],
 ['leave','Leave the Day Behind',10,'a','Restorative yoga',['child','fig4','butterfly','legschair','diaph','savasana']],
 ['moon','Under the Moon',10,'a','Stretching and breathing',['neckrelease','crossbody','catcow','twist','fold','diaph']],
 ['sunday','The Sunday Recovery',20,'r','A longer, gentle recovery session',['catcow','thread','child','lowlunge','fig4','butterfly','twist','legschair','bodyscan','savasana']],
 ['unwind','The Housekeeper’s Unwind',10,'a','After-cleaning stretch sequence',['catcow','child','hipflex','fig4','doorchest','calfstretch','neckrelease','legschair','diaph']],
 ['pre','The Pre-Clean Warm-Up',6,'b','Gentle dynamic movement before physical work',['march','shcircle','wristcircle','handopen','hinge','shallowsq','heelraise','scapsqueeze','shift','anklemob']],
 ['wrist2','Two-Minute Wrist Rescue',2,'d','Hands and forearms',['handopen','wristcircle','scrubstretch','fingerext']],
 ['breath2','Two-Minute Breath Reset',2,'d','Slow breathing',['diaph']],
 ['neck2','Two-Minute Neck and Shoulders',2,'d','Quick tension release',['shcircle','neckrelease','crossbody']],
 ['feet5','Five-Minute Tired Feet',5,'d','Calves, ankles and feet',['anklemob','calfstretch','heelraise','footmob']],
 ['stand5','Five-Minute Standing Stretch',5,'d','Mid-clean standing stretches',['backopen','crescent','doorchest','calfstretch','neckrelease']],
 ['morn','Morning Sun Flow',10,'b','Gentle movement before beginning the workday',['mountain','crescent','catcow','fold','w1','w2','twist']],
 ['btwyoga','Between-Houses Yoga',5,'d','Standing movements between appointments',['mountain','crescent','fold','triangle','hipflex']],
 ['hipsy','The Housekeeper’s Hips (Yoga)',10,'a','Hip mobility and flexibility',['fig4','lowlunge','butterfly','triangle','twist']],
 ['shoulders','Shoulders Under the Stars',10,'a','Shoulder and upper-back mobility',['thread','catcow','crossbody','doorchest','mermaid','neckrelease']],
 ['groundflow','The Grounding Flow',10,'b','Balance and body awareness',['mountain','shift','rooster','balance','w1','tc_close']],
 ['moonlight','Moonlight Unwind',15,'a','Restorative evening yoga',['catcow','child','twist','fig4','butterfly','legschair','savasana']],
 ['stillness','Stillness in Motion',10,'b','Slow, intentional movement',['tc_open','ball','mane','cloud','tc_close']],
 ['center','Find Your Center',8,'b','Supported balance exercises',['shift','rooster','balance','brushknee','tc_close']],
 ['celestial','The Celestial Flow',10,'b','Coordinated breathing and movement',['heavens','armswing','cloud','mane','ball','tc_close']],
 ['release','Release the Day',10,'a','Gentle evening movement meditation',['tc_open','armswing','heavens','ball','diaph','tc_close']],
 ['strongscrub','Strong Enough to Scrub',15,'r','Pushing and pulling strength',['wallpush','bandrow','bridge','hinge','birddog']],
 ['align','The Art of Alignment',10,'r','Posture and mobility',['pelvtilt','latbreath','scapsqueeze','mermaid','hinge']],
 ['foundation','The Housekeeper’s Foundation',15,'r','Legs, hips and balance',['chairsquat','bridge','clam','standside','heelraise','balance']],
 ['tall','Standing Tall',10,'r','Upright strength and posture',['mountain','scapsqueeze','heelraise','hinge','wallpush']],
 ['stability','Stellar Stability',12,'r','Balance and core control',['deadbug','birddog','balance','rooster','shift']],
 ['chaos','From Chaos to Calm',10,'a','Slow down after a hectic day',['neckrelease','shcircle','diaph','pmr']],
 ['recroom','The Housekeeper’s Recovery Room',15,'a','Hands, feet and whole-body relaxation',['handrecover','footmob','legschair','bodyscan']],
 ['lunar','The Lunar Unwind',10,'a','Evening restorative movement',['catcow','child','butterfly','legschair','diaph']],
 ['still','A Moment of Stillness',5,'a','Quiet breathing',['diaph','jaw']],
 ['restday','Rest-Day Movement',20,'r','Easy walking and soft stretching',['restwalk','catcow','calfstretch']],
 ['tai20','Moving Meditation (20)',20,'r','A fuller tai chi and qigong practice',['tc_open','armswing','heavens','cloud','mane','brushknee','rooster','shift','ball','tc_close']],
 ['strength10','Ten-Minute Strength Starter',10,'r','Simple full-body strength',['chairsquat','hinge','wallpush','bridge','bandrow']]
];
var WBODY={
 jaw:{m:'Masseter and temporalis muscles; temporomandibular joint (TMJ).',dem:'Clenching while concentrating or lifting, holding the head forward over work.',mob:['jaw','neckrelease'],str:[],yoga:['savasana'],pil:[],tc:[],erg:['Notice clenching while scrubbing or lifting and let the teeth part.','Keep the head over the shoulders rather than craned forward.'],care:'Jaw pain with locking, severe pain, or pain with chewing for more than a few days deserves a dental or medical check.'},
 neck:{m:'Upper trapezius, levator scapulae, scalenes, cervical spine.',dem:'Looking down at tubs and low surfaces, looking up for high shelves and ceilings.',mob:['neckrelease','shcircle'],str:['scapsqueeze'],yoga:['child','thread'],pil:['latbreath'],tc:['ball'],erg:['Use a long-handled tool for high corners instead of craning the neck.','Move the whole body down to work low, not just the head.','Take short breaks from looking up or down.'],care:'Neck pain with arm numbness or tingling, weakness, severe headache, or after a fall needs prompt medical attention.'},
 shoulders:{m:'Rotator cuff, deltoids, trapezius, serratus anterior, rhomboids.',dem:'Reaching overhead to dust, wiping walls and windows, pushing a mop, vacuuming.',mob:['shcircle','crossbody','armswing','doorchest'],str:['wallpush','bandrow','scapsqueeze'],yoga:['thread','crescent','w2'],pil:['wallpush','mermaid'],tc:['heavens','armswing','ball'],erg:['Use an extension pole for high surfaces so the elbows stay below shoulder height.','Alternate arms during repetitive wiping.','Keep tools close to your body.'],care:'Sudden weakness, a pop followed by pain, or night pain that keeps waking you needs medical attention.'},
 upperback:{m:'Rhomboids, middle and lower trapezius, thoracic spine and ribs.',dem:'Leaning forward over tubs, beds and counters; pushing carts and vacuums.',mob:['backopen','crescent','mermaid'],str:['bandrow','scapsqueeze'],yoga:['catcow','thread','child'],pil:['mermaid','latbreath'],tc:['heavens'],erg:['Raise low work to a comfortable height where possible.','Avoid long periods bent forward without a break.'],care:'Chest pain, shortness of breath, or pain after a fall or injury needs immediate medical attention.'},
 lowerback:{m:'Erector spinae, multifidus, quadratus lumborum, abdominals, glutes.',dem:'Bending over to scrub, lifting loads, making beds, carrying vacuums.',mob:['pelvtilt','hinge','catcow'],str:['bridge','birddog','deadbug','heelslide','hinge'],yoga:['child','catcow','fig4','twist','legschair'],pil:['pelvtilt','heelslide','bridge','birddog','deadbug'],tc:['shift'],erg:['Hinge at the hips, keep the load close, and use legs to lift.','Use a stool or knee pads to avoid prolonged bending.','Split loads and use carts.'],care:'Back pain with leg weakness, numbness, bladder or bowel changes, fever, or after a significant fall needs urgent medical attention.'},
 elbows:{m:'Forearm flexors and extensors where they attach at the elbow; triceps; biceps.',dem:'Repeated scrubbing, wringing, gripping tools.',mob:['scrubstretch','wristcircle','fingerext'],str:['wallpush','bandrow'],yoga:['child'],pil:['wallpush'],tc:['brushknee'],erg:['Choose tools with larger, cushioned handles.','Alternate hands and tasks.','Avoid hard gripping with a bent wrist.'],care:'Persistent elbow pain, swelling, or pain that wakes you at night deserves a clinician’s check.'},
 wrists:{m:'Wrist flexors and extensors, carpal bones, median nerve.',dem:'Scrubbing, wringing, gripping spray bottles, vacuum handles.',mob:['wristcircle','scrubstretch','fingerext','handrecover'],str:['wallpush'],yoga:['catcow'],pil:['wallpush'],tc:['brushknee'],erg:['Keep the wrist straight when scrubbing: use the whole arm and body.','Use long-handled brushes and extension tools.','Alternate hands and tasks.'],care:'Numbness, tingling, night symptoms, or weak grip are signs to see a clinician.'},
 hands:{m:'Intrinsic hand muscles, finger flexors and extensors, tendons.',dem:'Gripping spray bottles, wringing cloths, repetitive pinching and squeezing.',mob:['handopen','fingerext','handrecover'],str:[],yoga:[],pil:[],tc:[],erg:['Use gloves that fit well and have a grip but are not too tight.','Choose spray bottles with easy triggers.','Take micro-breaks to open the hands.'],care:'Numbness, tingling, locking fingers, or persistent pain needs medical attention. Skin cracking or rash deserves care too.'},
 hips:{m:'Hip flexors, glute medius and minimus, deep hip rotators.',dem:'Stepping on and off stools, kneeling, long hours walking and standing.',mob:['hipflex','fig4','lowlunge','butterfly'],str:['clam','sideleg','standside','bridge'],yoga:['fig4','lowlunge','butterfly','w2','triangle'],pil:['clam','sideleg','bridge'],tc:['shift','cloud'],erg:['Rotate tasks so one hip is not always doing the work.','Step, do not twist, when you change direction while carrying.'],care:'Groin pain with limping, locking, or pain after a fall needs medical attention.'},
 glutes:{m:'Gluteus maximus, medius and minimus.',dem:'Lifting from the floor, climbing stairs, standing up from kneeling.',mob:['fig4'],str:['bridge','clam','chairsquat','standside'],yoga:['fig4','w1'],pil:['bridge','clam','sideleg'],tc:['shift'],erg:['Use the legs and glutes to lift, not the back.','Keep loads close.'],care:'Pain that runs down the leg with numbness or weakness needs medical attention.'},
 knees:{m:'Quadriceps, hamstrings, patellar tendon, menisci and ligaments.',dem:'Kneeling to scrub, repeated squatting, stairs.',mob:['calfstretch','hipflex'],str:['chairsquat','shallowsq','heelraise','standside'],yoga:['w1','w2'],pil:['clam','bridge'],tc:['shift','rooster'],erg:['Use good knee pads or a kneeling pad and alternate between kneeling and standing.','Use long-handled tools to reduce kneeling.','Avoid twisting the knee while loaded.'],care:'Knee swelling, locking, giving way, or pain after a twist or fall needs medical attention.'},
 calves:{m:'Gastrocnemius and soleus.',dem:'Long hours standing and walking, stairs.',mob:['calfstretch','anklemob'],str:['heelraise'],yoga:['fold','legschair'],pil:['heelraise'],tc:['shift'],erg:['Wear supportive footwear.','Take short sits to elevate the feet when you can.'],care:'Calf pain, swelling, warmth or redness, especially in one leg, needs prompt medical attention.'},
 ankles:{m:'Ankle ligaments, tibialis muscles, peroneal muscles.',dem:'Uneven floors, stairs, stepping on stools.',mob:['anklemob','calfstretch'],str:['heelraise','balance'],yoga:['mountain'],pil:['heelraise'],tc:['rooster','shift'],erg:['Wear shoes with grip and support.','Avoid stools without a firm base.'],care:'An ankle that swells, will not bear weight, or gives way often needs a medical check.'},
 feet:{m:'Plantar fascia, intrinsic foot muscles, arches.',dem:'Long hours on hard floors, carrying loads.',mob:['footmob','anklemob'],str:['heelraise','balance'],yoga:['mountain'],pil:['heelraise'],tc:['shift'],erg:['Choose supportive, cushioned footwear that fits and replace worn shoes.','Alternate shoes between days.','Use an anti-fatigue mat where you stand a lot.'],care:'Heel pain that does not ease, foot numbness, wounds that do not heal, or swelling needs medical attention.'}
};
/* ergonomics: [title, easier, strain, tip, goodPose, badPose] */
var WERGO=[
 ['Vacuuming without excessive reaching or twisting','Stagger your feet and step with the vacuum, shifting weight from one leg to the other. Keep the machine close to your body.','Long, one-armed reaching with the trunk twisted for many strokes.','Use short forward and back strokes and move your feet, not your spine.','brushA','reachFar'],
 ['Mopping with better body mechanics','Face the direction of the push, keep the mop close, and step as you go. Wring with a mop bucket that has a press.','Reaching far to one side with a rounded back and twisting to wring.','Switch sides regularly and use a lighter, adjustable mop.','mane','reachFar'],
 ['Scrubbing shower walls','Use a long-handled brush or pole and work at chest height. Alternate hands.','Overhead scrubbing with arms high for long periods.','Break the wall into zones and rest the arms between zones.','reachClose','reachFar'],
 ['Cleaning bathtubs','Kneel on a pad beside the tub or sit on a low stool, and keep the load close.','Leaning deeply over the tub edge with the feet off the floor.','A long-handled tool or a stool lets you stay supported.','kneel','fold'],
 ['Making beds','Lower the bed to a comfortable working height if possible, and walk around the bed instead of reaching across.','Reaching far across a bed with a rounded back.','Fold in thirds and tuck each corner from a staggered stance.','liftB','reachFar'],
 ['Changing fitted sheets','Work one corner at a time, lifting the mattress edge slightly with a straight back and bent knees.','Lifting the whole mattress with a twisted trunk.','Use a mattress lifter tool if available.','liftB','lift'],
 ['Cleaning baseboards','Kneel on a pad or sit on a low stool, and move along the baseboard.','Folding at the waist and holding it.','Use a long-handled tool when you can.','kneel','fold'],
 ['Lifting and carrying supplies','Keep the load close at waist height. Bend knees, hinge hips, and look ahead. Split heavy loads.','Lifting from the floor with a rounded back and twisting while holding the load.','Use a cart and keep supplies at waist height.','liftB','fold'],
 ['Carrying vacuum cleaners','Hold it close to the body with both hands, or use a model with a shoulder strap. Carry up stairs in two steps if needed.','Holding a heavy vacuum out to one side.','Consider a lighter vacuum or leaving one upstairs.','liftB','reachFar'],
 ['Cleaning overhead surfaces','Use an extension pole and keep the arm below shoulder height whenever possible.','Reaching overhead with arms high for long periods.','Use a stable step stool, not a chair.','reachClose','reach'],
 ['Cleaning toilets','Kneel on a pad or crouch with support, and keep the wrist neutral.','Folding forward at the waist with a bent wrist.','Use a long-handled brush.','kneel','fold'],
 ['Washing windows','Use a squeegee with an extension pole. Work at chest height.','Reaching high and wide above the head.','Alternate hands every few minutes.','reachClose','reach'],
 ['Moving appropriate lightweight objects safely','Slide or roll light items rather than lifting. Ask for help with heavy ones.','Lifting awkward loads from low positions.','Know your limit and use a dolly.','liftB','lift'],
 ['Working on low surfaces','Kneel with a pad or use a low stool. Keep the work in front of you.','Bending over at the waist for long stretches.','Switch positions every few minutes.','kneel','fold'],
 ['Kneeling and using knee protection','Choose good knee pads or a thick kneeling pad. Alternate between kneeling and standing.','Kneeling on a hard floor for long periods.','Stand up and move regularly.','kneel','fold'],
 ['Alternating hands and tasks','Switch hands and rotate between heavy, light, standing and kneeling tasks.','Doing the same task with the same hand for an hour.','Plan the day so no one task goes too long.','reachClose','reachFar'],
 ['Choosing adjustable cleaning tools','Telescoping handles let you stand tall while working low and high.','Short handles that force bending.','Adjust to your height and keep the wrist straight.','reachClose','fold'],
 ['Reducing excessive gripping and wrist strain','Use larger, cushioned handles, loose relaxed grip, and the whole arm for scrubbing.','Hard gripping with a bent wrist.','Take micro-breaks to open the hands.','reachClose','reachFar'],
 ['Organizing cleaning supplies to reduce unnecessary lifting','Store heavy items at waist height. Use a caddy for the daily kit and a cart for the rest.','Storing heavy items on the floor or above the shoulders.','Refill small bottles from large containers at a counter.','liftB','lift']
];
var WORACLE=[
 ['The Grounding Moon','Stand with both feet flat and feel the floor. Take five slow breaths before the next room.'],
 ['The Golden Breath','Breathe in for four, out for six, three times. No holding.'],
 ['The Resting Star','Sit for two minutes today with nothing in your hands.'],
 ['The Solar Stretch','Reach both arms overhead and take one long exhale.'],
 ['The Celestial Balance','Stand on one leg beside a counter for ten seconds, then switch.'],
 ['The Gentle Reminder','Drink a glass of water and roll your shoulders.'],
 ['The Keeper of Stillness','Close your eyes for one full minute at the end of the day.']];
var WSRC=[
 ['NCCIH: Yoga, effectiveness and safety','https://www.nccih.nih.gov/health/yoga-what-you-need-to-know'],
 ['NCCIH: Tai chi','https://www.nccih.nih.gov/health/tai-chi-what-you-need-to-know'],
 ['NCCIH: Qigong','https://www.nccih.nih.gov/health/qigong-what-you-need-to-know'],
 ['NIOSH: About ergonomics and work-related musculoskeletal disorders','https://www.cdc.gov/niosh/ergonomics/about/index.html'],
 ['NIOSH: Identify ergonomic risk factors','https://www.cdc.gov/niosh/ergonomics/ergo-programs/risk-factors.html'],
 ['OSHA: Ergonomics overview','https://www.osha.gov/ergonomics'],
 ['NHS: How to improve your strength and flexibility','https://www.nhs.uk/live-well/exercise/how-to-improve-strength-flexibility/'],
 ['NHS: Physical activity guidelines for adults aged 19 to 64','https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/']];
var WSRCBY={yoga:[0],taichi:[1],qigong:[2],pilates:[6,7],strength:[6,7],reset:[3,4,5],recovery:[0,6]};
