// exercise-details.js = more about every exercise for the Exercise library: what it trains, the usual mistake, and its drawing.
// The exercises themselves (name, how, level, equipment) are in js/content/fitness-data.js.
//   id | what it trains | the usual mistake | name of the drawing (empty = none), see js/components/exercise-drawing.js
window.MB = window.MB || {};

MB.exerciseDetails = Object.fromEntries(`
sit-stand|Front of the thighs, bottom|Falling back into the chair instead of sitting down slowly|sit
leg-press|Front of the thighs, bottom|Pushing with the toes, so the heels lift|
squat|Front of the thighs, bottom, core|Knees falling inward|squat
goblet|Front of the thighs, bottom, upper back|Leaning forward because the weight is too far from the body|goblet
slow-squat|Front of the thighs, bottom, core|Rushing the way up and losing balance|squat
goblet-slow|Front of the thighs, bottom, upper back|Bouncing at the bottom instead of stopping|goblet
side-leg|Side of the hips|Rolling the upper hip back|sidelift
step-up|Front of the thighs, bottom|Pushing off with the lower foot|step
split-squat|Front of the thighs, bottom|A step that's too short, so the front heel lifts|split
reverse-lunge|Front of the thighs, bottom, balance|Feet on one line, which makes you wobble|split
rear-split|Front of the thighs, bottom, balance|Pushing with the back foot|rearsplit
calf-raise|Calves|Bouncing instead of going up and down slowly|
bridge|Bottom, back of the thighs|Arching the lower back at the top|bridge
hip-hinge|Bottom, back of the thighs, back|Bending the knees like in a squat|hinge
one-bridge|Bottom, back of the thighs, core|One hip hanging lower|onebridge
band-pull|Bottom, back of the thighs, back|Pulling with the arms|hinge
rdl|Bottom, back of the thighs, back|Rounding the back to get lower|hingeweight
one-hinge|Bottom, back of the thighs, balance|Turning the hip open to the side|onehinge
deadlift|Bottom, legs, back, grip|Lifting with a round back or jerking the weight|hingeweight
wall-push|Chest, back of the arms, shoulders|Hips staying behind while the chest moves|wallpush
band-press|Chest, back of the arms, shoulders|Shoulders creeping up to the ears|press
machine-press|Chest, back of the arms, shoulders|Letting the weight slam back|
incline-push|Chest, back of the arms, core|Sagging hips|inclinepush
floor-press|Chest, back of the arms|Dropping the elbows onto the floor|floorpress
overhead|Shoulders, back of the arms, core|Leaning back to get the weight up|overhead
push-up|Chest, back of the arms, core|Elbows pointing straight out to the sides|pushup
heavy-floor-press|Chest, back of the arms|Losing the slow way down|floorpress
towel-pull|Upper back, front of the arms|Holding your breath|sitpull
floor-angel|Upper back, back of the shoulders|Lifting the chin and pressing the neck together|floorangel
band-row|Upper back, front of the arms|Swinging the whole body|sitpull
pulldown|Upper back, front of the arms|Leaning far back to pull more weight|
row|Upper back, front of the arms|Twisting the body to lift the weight|row
towel-door|Upper back, back of the shoulders|Hurrying through the 3-second stop|floorangel
slow-down|Upper back, front of the arms, grip|Dropping in the lower half|pullup
row-heavy|Upper back, front of the arms|Using a swing to start|row
pull-up|Upper back, front of the arms, grip|Kicking with the legs|pullup
angel-slow|Upper back, back of the shoulders|Tightening the lower back|floorangel
dead-bug|Deep stomach muscles|The lower back lifting off the floor|deadbug
bird-dog|Deep stomach and back muscles, bottom|Lifting the leg so high that the back sinks|birddog
knee-plank|Stomach, shoulders|Hips too high, like a tent|kneeplank
plank|Stomach, shoulders, bottom|Hips sagging toward the floor|plank
slow-bug|Deep stomach muscles|Holding the breath|deadbug
side-plank|Side of the stomach, hips|Rolling forward onto the chest|sideplank
band-hold|Side of the stomach|Letting the band turn the shoulders|press
reach-plank|Stomach, shoulders|Rocking the hips from side to side|shouldertap
long-bug|Deep stomach muscles|Lowering the leg further than the back can hold|deadbug
carry-one|Side of the stomach, grip, shoulders|Leaning away from the weight|carry
carry-two|Grip, shoulders, core|Long, bouncing steps|carry
one-leg|Ankles, hips, balance|Looking around instead of at one point|oneleg
heel-toe|Balance|Going fast to get it over with|
leg-reach|Ankles, hips, balance|Putting weight on the reaching foot|oneleg
quick-stand|Front of the thighs, bottom, speed|Doing so many that they get slow|sit
quick-push|Chest, back of the arms, speed|Standing so far away that you fall into the wall|wallpush
small-jump|Legs, speed|Landing with stiff knees|jump
`.trim().split("\n").map((line) => { const [id, muscles, mistake, drawing] = line.split("|"); return [id, { muscles, mistake, drawing }]; }));

// Drawings for some stretches and moves that have no levels
MB.moveDrawings = { "hip-front": "halfkneel", hamstring: "hamstring", cat: "cat", "figure-four": "figurefour", ankle: "ankle", chest: "doorway", march: "march", walk: "walk", jog: "march" };
