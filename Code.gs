const TAB = {
  settings: "Settings",
  drivers: "Drivers",
  results: "Results",
  mastery: "Mastery",
  questions: "Questions",
  board: "Coach Board"
};

const QUESTION_BANK = [
  ["S01", "Signs & Signals", "An eight-sided (octagon) sign always means:", "Stop", "Yield", "Railroad crossing", "No passing zone", "A", "The octagon shape is used only for STOP signs. Come to a complete stop at the line, crosswalk, or before the intersection."],
  ["S02", "Signs & Signals", "A downward-pointing triangle sign means:", "Stop", "Yield", "Merge", "Warning ahead", "B", "A YIELD sign means slow down and give the right-of-way to traffic and pedestrians. Stop if needed."],
  ["S03", "Signs & Signals", "Yellow diamond-shaped signs are used to:", "Give directions", "Warn of possible hazards ahead", "Show motorist services", "Mark a school zone", "B", "Yellow diamonds are warning signs, like curves, merging lanes, or slippery roads."],
  ["S04", "Signs & Signals", "A five-sided (pentagon) sign warns you of:", "A railroad crossing", "A no passing zone", "A school zone or school crossing", "A hospital", "C", "The pentagon shape is used for school zone and school crossing signs. Watch for children."],
  ["S05", "Signs & Signals", "A round yellow sign with an X and two Rs means:", "Road repair ahead", "Railroad crossing ahead", "Rest area ahead", "Right lane ends", "B", "The round yellow sign warns of a railroad crossing ahead. Slow down, look, and listen."],
  ["S06", "Signs & Signals", "Orange signs are used for:", "Construction and work zones", "Recreation areas", "Hospitals", "School zones", "A", "Orange means a work zone. Slow down, obey flaggers, and watch for workers and equipment."],
  ["S07", "Signs & Signals", "Brown signs point you toward:", "Hospitals", "Parks, recreation, and cultural sites", "Gas and food", "Detours", "B", "Brown guide signs show parks, historic sites, and recreation areas."],
  ["S08", "Signs & Signals", "Blue signs show:", "Motorist services like gas, food, and lodging", "Warnings", "Speed limits", "Work zones", "A", "Blue guide signs point out services for drivers."],
  ["S09", "Signs & Signals", "A white rectangular sign with black letters, like a speed limit sign, is a:", "Warning sign", "Guide sign", "Regulatory sign", "Construction sign", "C", "White rectangles are regulatory signs. They tell you the law, like speed limits and turn rules."],
  ["S10", "Signs & Signals", "A pennant-shaped (sideways triangle) sign on the left side of the road means:", "No passing zone", "Yield ahead", "Merge left", "School crossing", "A", "The pennant-shaped yellow sign marks the start of a no passing zone."],
  ["S11", "Signs & Signals", "A flashing red traffic light means:", "Slow down and proceed", "Come to a full stop, then go when it is safe", "The light is broken, keep going", "Stop only if cars are coming", "B", "Treat a flashing red light exactly like a STOP sign."],
  ["S12", "Signs & Signals", "A flashing yellow traffic light means:", "Stop and wait", "Speed up to clear the intersection", "Slow down and proceed with caution", "The light is about to turn green", "C", "A flashing yellow light means slow down and go carefully."],
  ["S13", "Signs & Signals", "A steady yellow light means:", "The light is about to turn red. Stop if you can do so safely", "Speed up to beat the red light", "Proceed with caution without stopping", "Pedestrians may cross", "A", "Steady yellow is a warning that red is coming. Stop if it is safe. Do not speed up."],
  ["S14", "Signs & Signals", "A flashing yellow left-turn arrow means:", "You have a protected left turn", "You may turn left after yielding to oncoming traffic and pedestrians", "Left turns are not allowed", "Stop, then turn", "B", "A flashing yellow arrow lets you turn left, but oncoming traffic has the right-of-way."],
  ["S15", "Signs & Signals", "A steady green arrow means:", "You may turn in that direction. Oncoming traffic must stop", "You must yield before turning", "Turn only after a full stop", "The turn lane is closed", "A", "A green arrow is a protected turn. Still watch for pedestrians and cars running the light."],
  ["S16", "Signs & Signals", "If a traffic signal is completely dark because of a power outage, you should:", "Drive through if no one is coming", "Treat it like a four-way stop", "Honk and proceed", "Follow the car ahead", "B", "A dark signal is treated like an all-way stop."],
  ["S17", "Signs & Signals", "A solid yellow line on your side of the center line means:", "You may pass when it is clear", "Passing is not allowed from your side", "The lane is for turning only", "The road is one way", "B", "A solid yellow line on your side means no passing."],
  ["S18", "Signs & Signals", "Broken white lines between lanes mean:", "Lanes are going opposite directions", "Lane changes are not allowed", "Traffic is going the same direction and you may change lanes when safe", "The shoulder starts here", "C", "White lines separate lanes moving the same direction. Broken lines mean you may change lanes when it is safe."],
  ["S19", "Signs & Signals", "A center lane marked with a solid yellow line and a broken yellow line on each side is used for:", "Passing", "Left turns from either direction", "Parking", "Emergency vehicles only", "B", "This is a shared two-way left-turn lane. Use it only to start or finish a left turn."],
  ["S20", "Signs & Signals", "An orange triangle with a red border on the back of a vehicle means:", "Hazardous materials", "Slow-moving vehicle", "Student driver", "Wide load", "B", "This emblem marks slow-moving vehicles like farm equipment. Slow down and pass only when safe."],

  ["R01", "Rules of the Road", "At a four-way stop, two cars arrive at the same time. Who goes first?", "The car on the left", "The car on the right", "The bigger vehicle", "The car going straight", "B", "When two vehicles arrive at the same time, yield to the vehicle on your right."],
  ["R02", "Rules of the Road", "At an intersection with no signs or signals, you should:", "Go first if you are on the larger road", "Yield to vehicles already in the intersection and to the vehicle on your right", "Speed up to get through quickly", "Honk to warn others", "B", "At uncontrolled intersections, yield to cars already there and to the car on your right."],
  ["R03", "Rules of the Road", "In Tennessee, you should signal a turn at least how far before turning?", "10 feet", "25 feet", "50 feet", "500 feet", "C", "Signal continuously for at least the last 50 feet before you turn."],
  ["R04", "Rules of the Road", "When turning left on a green light with no arrow, you must:", "Go before oncoming traffic", "Yield to oncoming traffic and pedestrians", "Stop completely first", "Turn into the far right lane", "B", "A plain green light means oncoming traffic has the right-of-way over your left turn."],
  ["R05", "Rules of the Road", "Turning right on a red light is allowed when:", "You slow down and look", "You come to a full stop, yield, and no sign prohibits it", "Traffic is light", "Never", "B", "Stop completely, yield to traffic and pedestrians, and turn only if no sign says NO TURN ON RED."],
  ["R06", "Rules of the Road", "An ambulance with its siren and lights on is coming toward you. You should:", "Speed up to get out of the way", "Stop where you are in the lane", "Pull over to the right edge of the road and stop", "Keep driving at the same speed", "C", "Pull to the right and stop until the emergency vehicle passes. Do not stop in an intersection."],
  ["R07", "Rules of the Road", "Under Tennessee's Move Over Law, when you approach a stopped emergency vehicle with flashing lights, you must:", "Honk to alert the officer", "Move into a lane away from it if safe, or slow down if you cannot move over", "Stop behind it", "Speed up to pass quickly", "B", "Move over a lane when it is safe. If you can't, slow down. This also covers tow trucks, utility, and highway maintenance vehicles."],
  ["R08", "Rules of the Road", "You may not park within how many feet of a fire hydrant?", "5 feet", "10 feet", "15 feet", "30 feet", "C", "Keep at least 15 feet away from a fire hydrant."],
  ["R09", "Rules of the Road", "You may not park within how many feet of a railroad crossing?", "15 feet", "20 feet", "30 feet", "50 feet", "D", "Stay at least 50 feet away from the nearest rail when parking."],
  ["R10", "Rules of the Road", "You may not park within how many feet of a stop sign?", "10 feet", "20 feet", "30 feet", "50 feet", "C", "Do not park within 30 feet of a stop sign, yield sign, or traffic signal."],
  ["R11", "Rules of the Road", "When parking downhill next to a curb, turn your front wheels:", "Toward the curb", "Away from the curb", "Straight ahead", "It does not matter", "A", "Downhill: wheels toward the curb, so the car rolls into the curb if the brakes fail."],
  ["R12", "Rules of the Road", "When parking uphill next to a curb, turn your front wheels:", "Toward the curb", "Away from the curb", "Straight ahead", "It does not matter", "B", "Uphill with a curb: wheels away from the curb, so the tire catches the curb if the car rolls back."],
  ["R13", "Rules of the Road", "When pulling out of a driveway or parking lot onto a road, you must:", "Yield to all traffic and pedestrians", "Honk and pull out", "Expect cars to stop for you", "Pull out quickly", "A", "Vehicles entering from a driveway or alley must yield to everyone already on the road and sidewalk."],
  ["R14", "Rules of the Road", "When stopping at a railroad crossing, stop between:", "5 and 10 feet from the nearest rail", "15 and 50 feet from the nearest rail", "50 and 100 feet from the nearest rail", "Right on the tracks", "B", "Stop no closer than 15 feet and no farther than 50 feet from the nearest rail."],
  ["R15", "Rules of the Road", "You must use your headlights:", "Only when it is completely dark", "From 30 minutes after sunset until 30 minutes before sunrise, and when it is hard to see", "Only on highways", "Only in rain", "B", "Use headlights from 30 minutes after sunset to 30 minutes before sunrise, and any time rain, fog, or snow makes it hard to see."],
  ["R16", "Rules of the Road", "You should dim your high beams when an oncoming vehicle is within about:", "100 feet", "200 feet", "500 feet", "1 mile", "C", "Switch to low beams within 500 feet of oncoming traffic so you do not blind the other driver."],
  ["R17", "Rules of the Road", "In a roundabout, you should:", "Drive clockwise", "Yield to traffic already in the circle and drive counterclockwise", "Stop in the circle to let others in", "Use the left lane to exit", "B", "Yield before entering, then travel counterclockwise to your exit."],
  ["R18", "Rules of the Road", "A pedestrian is in a crosswalk where you want to turn. You must:", "Honk so they move faster", "Yield and let them finish crossing", "Drive around them", "Turn if you have a green light", "B", "Always yield to pedestrians in a crosswalk, marked or unmarked."],
  ["R19", "Rules of the Road", "You missed your exit on the interstate. You should:", "Back up on the shoulder", "Make a U-turn through the median", "Go to the next exit", "Stop and wait for help", "C", "Never back up or turn around on an interstate. Take the next exit."],
  ["R20", "Rules of the Road", "When you enter an interstate, you should use the acceleration lane to:", "Stop and wait for a gap", "Speed up to match the speed of traffic", "Pass slower cars", "Park temporarily", "B", "Use the ramp and acceleration lane to reach the speed of traffic, then merge into a safe gap."],

  ["T01", "Teen Driver Laws", "What is the minimum age to get a Learner Permit in Tennessee?", "14", "15", "16", "17", "B", "You must be at least 15 and pass the knowledge test and vision screening."],
  ["T02", "Teen Driver Laws", "With a Learner Permit, you may drive only when:", "A licensed driver 21 or older is in the front seat", "Any licensed driver is in the car", "A friend with a license rides along", "It is daylight", "A", "A licensed driver 21 or older must ride in the front passenger seat."],
  ["T03", "Teen Driver Laws", "With a Learner Permit, you may NOT drive between:", "9 p.m. and 5 a.m.", "10 p.m. and 6 a.m.", "11 p.m. and 6 a.m.", "Midnight and 5 a.m.", "B", "Learner Permit holders may not drive from 10 p.m. to 6 a.m."],
  ["T04", "Teen Driver Laws", "How long must you hold a Learner Permit before getting an Intermediate Restricted License?", "90 days", "120 days", "180 days", "1 year", "C", "You must hold the Learner Permit for at least 180 days."],
  ["T05", "Teen Driver Laws", "How many hours of supervised driving must be certified before the Intermediate Restricted License?", "20 hours, 5 at night", "40 hours, 5 at night", "50 hours, 10 at night", "100 hours, 20 at night", "C", "A parent or guardian must certify 50 hours of driving, including 10 hours at night."],
  ["T06", "Teen Driver Laws", "What is the minimum age for an Intermediate Restricted License?", "15", "16", "17", "18", "B", "You must be at least 16 and have held your Learner Permit for 180 days."],
  ["T07", "Teen Driver Laws", "With an Intermediate Restricted License, you generally may not drive between:", "10 p.m. and 6 a.m.", "11 p.m. and 6 a.m.", "Midnight and 5 a.m.", "9 p.m. and 7 a.m.", "B", "The Intermediate Restricted curfew is 11 p.m. to 6 a.m., with limited exceptions."],
  ["T08", "Teen Driver Laws", "With an Intermediate Restricted License, how many passengers may you generally have?", "None", "One, unless a passenger is 21 or older", "Three", "As many as there are seat belts", "B", "You may have only one passenger unless one or more passengers are 21 or older, with limited exceptions."],
  ["T09", "Teen Driver Laws", "To move up to the Intermediate Unrestricted License, you must be at least:", "16", "17", "18", "21", "B", "You must be 17 and have held the Intermediate Restricted License for one year with a good record."],
  ["T10", "Teen Driver Laws", "Drivers with a Learner Permit or Intermediate License may use a cell phone while driving:", "Only hands-free", "Only at red lights", "Not at all", "Only for texting parents", "C", "Teen GDL drivers are banned from all cell phone use while driving, including hands-free."],
  ["T11", "Teen Driver Laws", "Under Tennessee's Graduated Driver License rules, who must wear a seat belt?", "Only the driver", "Only front-seat riders", "The driver and all passengers", "Only passengers under 12", "C", "In a teen driver's car, the driver and every passenger must buckle up."],

  ["A01", "Alcohol & Drugs", "For drivers 21 and older, Tennessee presumes you are under the influence at a BAC of:", "0.02%", "0.05%", "0.08%", "0.10%", "C", "A BAC of 0.08% or higher means you are presumed under the influence."],
  ["A02", "Alcohol & Drugs", "For drivers under 21, it is illegal to drive with a BAC of:", "0.02% or higher", "0.05% or higher", "0.08% or higher", "0.10% or higher", "A", "Under 21, a BAC of just 0.02% is against the law. Basically, zero tolerance."],
  ["A03", "Alcohol & Drugs", "Tennessee's Implied Consent Law means:", "You can refuse any test with no penalty", "By driving, you have agreed to be tested for alcohol or drugs if lawfully asked", "Police need a warrant for every test", "Only commercial drivers can be tested", "B", "Driving on Tennessee roads means you have agreed to testing. Refusing has its own penalties."],
  ["A04", "Alcohol & Drugs", "What is the only thing that sobers a person up?", "Coffee", "A cold shower", "Time", "Eating food", "C", "Only time lets the body remove alcohol. Coffee and showers do not lower BAC."],
  ["A05", "Alcohol & Drugs", "Which of these can make you unsafe to drive?", "Prescription medicine", "Over-the-counter cold or allergy medicine", "Illegal drugs", "All of the above", "D", "Many medicines cause drowsiness. You can be charged with DUI for any drug that impairs you."],
  ["A06", "Alcohol & Drugs", "Alcohol affects which driving skill first?", "Judgment", "Hearing", "Steering strength", "Eyesight color", "A", "Judgment goes first, so a person who has been drinking often thinks they are fine when they are not."],
  ["A07", "Alcohol & Drugs", "Which drink has about the same amount of alcohol as a 12-ounce beer?", "A 5-ounce glass of wine", "A 1.5-ounce shot of liquor", "Both of these", "Neither of these", "C", "One standard drink is about 12 oz of beer, 5 oz of wine, or 1.5 oz of liquor."],
  ["A08", "Alcohol & Drugs", "If you become very sleepy while driving, the safest thing to do is:", "Turn up the radio", "Open the window", "Pull over in a safe place and rest", "Drive faster to get home sooner", "C", "Drowsy driving is like impaired driving. Pull off safely and rest or switch drivers."],

  ["H01", "Sharing the Road", "On a two-lane road, a school bus stops with red lights flashing and its stop arm out. You must:", "Stop only if you are behind it", "Stop, whether you are behind it or coming toward it", "Slow down and pass carefully", "Honk and pass", "B", "On an undivided road, traffic in both directions must stop and stay stopped until the bus moves or the lights turn off."],
  ["H02", "Sharing the Road", "You are on a divided highway with a median, going the opposite direction of a stopped school bus. You:", "Must stop", "Do not have to stop, but should watch carefully", "Must pull onto the shoulder", "Must make a U-turn", "B", "On a highway with separate roadways, traffic going the opposite way does not have to stop. Still go slowly and watch for children."],
  ["H03", "Sharing the Road", "Flashing yellow lights on a school bus mean:", "The bus is preparing to stop. Slow down and get ready to stop", "You may pass quickly", "The bus is broken down", "Children have finished crossing", "A", "Yellow lights come on before the bus stops. Red lights mean stop."],
  ["H04", "Sharing the Road", "If you can't see a large truck's side mirrors, then:", "The driver can still see you", "The truck driver probably can't see you", "You are at a safe distance", "You should honk", "B", "Trucks have large blind spots called No-Zones. If you can't see the mirrors, the driver can't see you."],
  ["H05", "Sharing the Road", "A large truck ahead of you is making a wide right turn. You should:", "Pass it on the right", "Stay back and give it room", "Honk to let the driver know you're there", "Squeeze into the space beside it", "B", "Trucks swing wide to turn. Never try to squeeze between a turning truck and the curb."],
  ["H06", "Sharing the Road", "When passing a bicyclist in Tennessee, you must leave at least:", "1 foot", "2 feet", "3 feet", "10 feet", "C", "Tennessee law requires at least 3 feet of space when passing a bicycle."],
  ["H07", "Sharing the Road", "A motorcycle is entitled to:", "Half a lane", "The full width of a lane", "Only the right side of the lane", "The shoulder", "B", "Motorcycles get a full lane. Never share a lane with one."],
  ["H08", "Sharing the Road", "When following a motorcycle, you should:", "Follow closer than you would a car", "Allow more following distance than you would for a car", "Pass it in the same lane", "Use your high beams", "B", "Motorcycles can stop quickly, so give them extra space."],
  ["H09", "Sharing the Road", "A pedestrian using a white cane or a guide dog is crossing. You should:", "Honk to help them", "Always yield and wait until they are completely across", "Drive slowly around them", "Flash your lights", "B", "Always yield to blind or visually impaired pedestrians. Do not honk, since it can startle them."],
  ["H10", "Sharing the Road", "In a work zone, you should:", "Drive at normal speed if no workers are seen", "Slow down, obey signs and flaggers, and watch for workers", "Change lanes often", "Use your phone to check directions", "B", "Work zones change quickly. Slow down and follow the flagger's directions."],
  ["H11", "Sharing the Road", "In Tennessee, children who are 4 to 8 years old and under 4 feet 9 inches should ride in:", "Just a seat belt", "A booster seat", "The front seat", "A rear-facing seat", "B", "Children ages 4 through 8 who are shorter than 4'9\" should use a booster seat."],

  ["D01", "Safe Driving", "A good way to check your following distance is to:", "Count car lengths out loud", "Count seconds after the car ahead passes a fixed object", "Watch the car's brake lights", "Stay one car length back for every 20 mph", "B", "Pick a sign or pole. When the car ahead passes it, count. You should not reach it too soon."],
  ["D02", "Safe Driving", "In rain, fog, or snow, your following distance should:", "Stay the same", "Get shorter", "Get longer", "Not matter", "C", "Bad weather means longer stopping distances, so leave more space."],
  ["D03", "Safe Driving", "If your car starts to hydroplane on a wet road, you should:", "Brake hard", "Speed up", "Ease off the gas and steer straight", "Turn the wheel sharply", "C", "Ease off the gas and keep the wheel steady until the tires grip again. Do not slam on the brakes."],
  ["D04", "Safe Driving", "If your car starts to skid, you should:", "Steer in the direction you want the front of the car to go", "Steer the opposite way", "Slam on the brakes", "Let go of the wheel", "A", "Look and steer where you want to go, and ease off the gas."],
  ["D05", "Safe Driving", "If a tire blows out while you are driving, you should:", "Brake hard right away", "Hold the wheel firmly, ease off the gas, and slow down gradually", "Swerve to the shoulder quickly", "Speed up to keep control", "B", "Keep a firm grip, let the car slow down, and pull off when safe."],
  ["D06", "Safe Driving", "If your brakes suddenly fail, you should first:", "Turn off the engine", "Pump the brake pedal", "Jump out of the car", "Shift into park", "B", "Pump the brakes to build pressure, then downshift and use the parking brake carefully."],
  ["D07", "Safe Driving", "When driving in fog, you should use:", "High beams", "Low beams", "Parking lights only", "No lights", "B", "High beams reflect off fog and make it harder to see. Use low beams."],
  ["D08", "Safe Driving", "Which road surface usually freezes first in cold weather?", "Bridges and overpasses", "Roads near houses", "Parking lots", "Gravel roads", "A", "Bridges and overpasses lose heat from above and below, so they ice up first."],
  ["D09", "Safe Driving", "The best way to check your blind spot before changing lanes is to:", "Use only your rearview mirror", "Use only your side mirror", "Turn your head and look over your shoulder", "Honk first", "C", "Mirrors leave blind spots. Always do a quick head check."],
  ["D10", "Safe Driving", "If you are blinded by oncoming headlights at night, you should look:", "Directly at the headlights", "Toward the right edge of your lane", "At your dashboard", "Behind you", "B", "Look toward the right edge of your lane until the car passes."],
  ["D11", "Safe Driving", "Under Tennessee's hands-free law, adult drivers may NOT:", "Use a GPS mounted on the dash", "Hold a phone or have it touching their body while driving", "Listen to music", "Talk to passengers", "B", "Drivers may not hold or support a phone with any part of their body. Teen GDL drivers may not use phones at all."],
  ["D12", "Safe Driving", "Your car stalls on railroad tracks and a train is coming. You should:", "Try to restart the engine", "Get everyone out and move away from the tracks toward the train at an angle", "Stay in the car", "Push the car off the tracks", "B", "Get out right away. Move toward the train at an angle so you aren't hit by flying debris."],
  ["D13", "Safe Driving", "Which is the biggest cause of crashes for new drivers?", "Bad weather", "Distraction and inexperience", "Mechanical failure", "Road construction", "B", "Most teen crashes come from distraction, speeding, and lack of experience, not the car or the road."],
  ["D14", "Safe Driving", "When should you check your mirrors?", "Only before backing up", "Every few seconds and before changing lanes or slowing down", "Only on the interstate", "Only at night", "B", "Check mirrors often so you always know what is around you."]
];

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Permit Prep")
    .addItem("Set up system", "setup")
    .addItem("Reload question bank", "reloadQuestions")
    .addItem("Refresh Coach Board", "refreshBoard")
    .addToUi();
}

const API = {
  getBootstrap: () => getBootstrap(),
  joinDriver: a => joinDriver(a[0]),
  getDriverStats: a => getDriverStats(a[0]),
  submitAttempt: a => submitAttempt(a[0]),
  getCoachData: a => getCoachData(a[0])
};

function doPost(e) {
  let out;
  try {
    const body = JSON.parse(e.postData.contents);
    if (!API[body.fn]) throw new Error("Unknown action.");
    out = { ok: true, data: API[body.fn](body.args || []) };
  } catch (err) {
    out = { ok: false, error: err.message };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return HtmlService.createHtmlOutputFromFile("Index")
    .setTitle(getSettings_().programName)
    .addMetaTag("viewport", "width=device-width, initial-scale=1, maximum-scale=1")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const st = ensureSheet_(TAB.settings, ["Setting", "Value"]);
  if (st.getLastRow() < 2) {
    st.getRange(2, 1, 6, 2).setValues([
      ["Program Name", "TN Permit Prep"],
      ["Coach PIN", "2468"],
      ["Exam Questions", 30],
      ["Pass Mark", 24],
      ["Time Limit Minutes", 60],
      ["Ready Average %", 85]
    ]);
  }
  ensureSheet_(TAB.drivers, ["Name", "Joined", "Last Active"]);
  ensureSheet_(TAB.results, ["Timestamp", "Driver", "Mode", "Topic", "Score", "Total", "Percent", "Passed", "Minutes"]);
  ensureSheet_(TAB.mastery, ["Driver", "Question ID", "Times Seen", "Times Correct", "Last Correct", "Updated"]);
  const qs = ensureSheet_(TAB.questions, ["ID", "Topic", "Question", "A", "B", "C", "D", "Answer", "Explanation"]);
  if (qs.getLastRow() < 2) reloadQuestions();
  ensureSheet_(TAB.board, ["Driver", "Status", "Mock Exams", "Best Score", "Last Score", "Last 3 Avg %", "Missed To Review", "Mastered", "Last Active"]);
  refreshBoard();
  const blank = ss.getSheetByName("Sheet1");
  if (blank && ss.getSheets().length > 1 && blank.getLastRow() === 0) ss.deleteSheet(blank);
  try {
    SpreadsheetApp.getUi().alert("Permit Prep is set up.\n\nNext: Deploy > New deployment > Web app.\nExecute as: Me\nWho has access: Anyone\n\nCoach PIN is in the Settings tab (default 2468). Change it before sharing.");
  } catch (e) {}
}

function reloadQuestions() {
  const sh = ensureSheet_(TAB.questions, ["ID", "Topic", "Question", "A", "B", "C", "D", "Answer", "Explanation"]);
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 9).clearContent();
  sh.getRange(2, 1, QUESTION_BANK.length, 9).setValues(QUESTION_BANK);
  sh.getRange(2, 1, QUESTION_BANK.length, 9).setWrap(true).setVerticalAlignment("top");
  sh.setColumnWidth(3, 340);
  sh.setColumnWidth(9, 340);
}

function ensureSheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  sh.getRange(1, 1, 1, headers.length).setValues([headers])
    .setFontWeight("bold").setFontColor("#ffffff").setBackground("#1e3a5f");
  sh.setFrozenRows(0);
  return sh;
}

function rows_(name) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).getValues();
}

function getSettings_() {
  const map = {};
  rows_(TAB.settings).forEach(r => map[String(r[0]).trim()] = r[1]);
  return {
    programName: map["Program Name"] || "TN Permit Prep",
    pin: String(map["Coach PIN"] || "2468"),
    examQuestions: Number(map["Exam Questions"]) || 30,
    passMark: Number(map["Pass Mark"]) || 24,
    timeLimit: Number(map["Time Limit Minutes"]) || 60,
    readyAvg: Number(map["Ready Average %"]) || 85
  };
}

function getQuestions_() {
  return rows_(TAB.questions).filter(r => r[0] && r[2]).map(r => ({
    id: String(r[0]), topic: String(r[1]), q: String(r[2]),
    options: [r[3], r[4], r[5], r[6]].map(String).filter(o => o.trim() !== ""),
    answer: "ABCD".indexOf(String(r[7]).trim().toUpperCase()),
    explain: String(r[8] || "")
  }));
}

function cleanName_(name) {
  return String(name || "").replace(/\s+/g, " ").trim().split(" ")
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ").slice(0, 40);
}

function getBootstrap() {
  const s = getSettings_();
  delete s.pin;
  return {
    settings: s,
    questions: getQuestions_(),
    drivers: rows_(TAB.drivers).map(r => String(r[0])).filter(String).sort()
  };
}

function joinDriver(name) {
  const n = cleanName_(name);
  if (!n) throw new Error("Please enter a name.");
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB.drivers);
  const exists = rows_(TAB.drivers).some(r => String(r[0]).toLowerCase() === n.toLowerCase());
  if (!exists) sh.appendRow([n, new Date(), new Date()]);
  return getDriverStats(n);
}

function readiness_(mocks, s) {
  if (!mocks.length) return { status: "Not started", level: 0, avg: 0 };
  const last3 = mocks.slice(-3);
  const avg = Math.round(last3.reduce((a, m) => a + m.percent, 0) / last3.length);
  if (last3.length === 3 && last3.every(m => m.passed) && avg >= s.readyAvg) return { status: "Ready to test", level: 3, avg: avg };
  if (mocks[mocks.length - 1].passed) return { status: "Almost there", level: 2, avg: avg };
  return { status: "Keep practicing", level: 1, avg: avg };
}

function statsFor_(name, results, mastery, qTopic, s) {
  const key = name.toLowerCase();
  const mine = results.filter(r => String(r[1]).toLowerCase() === key);
  const mocks = mine.filter(r => r[2] === "Mock Exam").map(r => ({
    date: Utilities.formatDate(new Date(r[0]), Session.getScriptTimeZone(), "MMM d"),
    score: Number(r[4]), total: Number(r[5]), percent: Number(r[6]), passed: r[7] === true || r[7] === "TRUE"
  }));
  const m = mastery.filter(r => String(r[0]).toLowerCase() === key);
  const topics = {};
  let mastered = 0;
  const missed = [];
  m.forEach(r => {
    const t = qTopic[String(r[1])];
    if (!t) return;
    if (!topics[t]) topics[t] = { seen: 0, correct: 0 };
    topics[t].seen += Number(r[2]);
    topics[t].correct += Number(r[3]);
    const last = r[4] === true || r[4] === "TRUE";
    if (last) mastered++; else missed.push(String(r[1]));
  });
  const lastTime = mine.length ? new Date(mine[mine.length - 1][0]) : null;
  return {
    name: name,
    attempts: mine.length,
    mockCount: mocks.length,
    best: mocks.length ? Math.max.apply(null, mocks.map(x => x.score)) : 0,
    last: mocks.length ? mocks[mocks.length - 1].score : 0,
    history: mocks.slice(-10),
    readiness: readiness_(mocks, s),
    topics: topics,
    mastered: mastered,
    missed: missed,
    lastActive: lastTime ? Utilities.formatDate(lastTime, Session.getScriptTimeZone(), "MMM d, h:mm a") : "—"
  };
}

function qTopicMap_() {
  const map = {};
  rows_(TAB.questions).forEach(r => map[String(r[0])] = String(r[1]));
  return map;
}

function getDriverStats(name) {
  const n = cleanName_(name);
  return statsFor_(n, rows_(TAB.results), rows_(TAB.mastery), qTopicMap_(), getSettings_());
}

function submitAttempt(p) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const s = getSettings_();
    const n = cleanName_(p.name);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const now = new Date();
    const total = p.answers.length;
    const score = p.answers.filter(a => a.correct).length;
    const percent = total ? Math.round(score / total * 100) : 0;
    const passed = p.mode === "Mock Exam" ? score >= s.passMark : percent >= 80;
    ss.getSheetByName(TAB.results).appendRow([now, n, p.mode, p.topic || "All", score, total, percent, passed, Math.round((p.seconds || 0) / 6) / 10]);

    const msh = ss.getSheetByName(TAB.mastery);
    const data = rows_(TAB.mastery);
    const index = {};
    data.forEach((r, i) => index[String(r[0]).toLowerCase() + "|" + r[1]] = i);
    const appends = [];
    p.answers.forEach(a => {
      const k = n.toLowerCase() + "|" + a.id;
      if (index[k] !== undefined) {
        const r = data[index[k]];
        r[2] = Number(r[2]) + 1;
        r[3] = Number(r[3]) + (a.correct ? 1 : 0);
        r[4] = !!a.correct;
        r[5] = now;
      } else {
        appends.push([n, a.id, 1, a.correct ? 1 : 0, !!a.correct, now]);
      }
    });
    if (data.length) msh.getRange(2, 1, data.length, 6).setValues(data);
    if (appends.length) msh.getRange(msh.getLastRow() + 1, 1, appends.length, 6).setValues(appends);

    const dsh = ss.getSheetByName(TAB.drivers);
    const drivers = rows_(TAB.drivers);
    const di = drivers.findIndex(r => String(r[0]).toLowerCase() === n.toLowerCase());
    if (di >= 0) dsh.getRange(di + 2, 3).setValue(now);
    else dsh.appendRow([n, now, now]);

    SpreadsheetApp.flush();
    refreshBoard();
    return getDriverStats(n);
  } finally {
    lock.releaseLock();
  }
}

function allSummaries_() {
  const s = getSettings_();
  const results = rows_(TAB.results);
  const mastery = rows_(TAB.mastery);
  const qTopic = qTopicMap_();
  return rows_(TAB.drivers).map(r => String(r[0])).filter(String)
    .map(n => statsFor_(n, results, mastery, qTopic, s))
    .sort((a, b) => b.readiness.level - a.readiness.level || b.best - a.best);
}

function refreshBoard() {
  const sh = ensureSheet_(TAB.board, ["Driver", "Status", "Mock Exams", "Best Score", "Last Score", "Last 3 Avg %", "Missed To Review", "Mastered", "Last Active"]);
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 9).clearContent().setBackground(null);
  const s = getSettings_();
  const list = allSummaries_();
  if (!list.length) return;
  const out = list.map(d => [d.name, d.readiness.status, d.mockCount, d.mockCount ? d.best + "/" + s.examQuestions : "—", d.mockCount ? d.last + "/" + s.examQuestions : "—", d.readiness.avg || "—", d.missed.length, d.mastered, d.lastActive]);
  sh.getRange(2, 1, out.length, 9).setValues(out);
  const colors = { "Ready to test": "#d1fae5", "Almost there": "#fef3c7", "Keep practicing": "#fee2e2", "Not started": "#e5e7eb" };
  sh.getRange(2, 2, out.length, 1).setBackgrounds(out.map(r => [colors[r[1]] || null]));
}

function getCoachData(pin) {
  const s = getSettings_();
  if (String(pin).trim() !== s.pin) throw new Error("That PIN is not correct.");
  const list = allSummaries_();
  const topicTotals = {};
  list.forEach(d => Object.keys(d.topics).forEach(t => {
    if (!topicTotals[t]) topicTotals[t] = { seen: 0, correct: 0 };
    topicTotals[t].seen += d.topics[t].seen;
    topicTotals[t].correct += d.topics[t].correct;
  }));
  return {
    drivers: list.map(d => ({ name: d.name, status: d.readiness.status, level: d.readiness.level, avg: d.readiness.avg, best: d.best, last: d.last, mocks: d.mockCount, missed: d.missed.length, mastered: d.mastered, lastActive: d.lastActive })),
    topics: topicTotals,
    examQuestions: s.examQuestions
  };
}
