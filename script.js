// 1. Campus Nodes: Name, Floor/Zone, Latitude, Longitude, Details
const nodes = {
  // Active Entry Gates & Rear Facilities
  MAIN_GATE:     { name: "Main Gate (Front Entrance)", floor: "Primary Entry for All", lat: 12.92480, lng: 77.57825, desc: "Primary Front Entrance Gate for all students, staff, and visitors." },
  CANTEEN:       { name: "College Canteen", floor: "Behind Main (Left)", lat: 12.92475, lng: 77.57855, desc: "Behind Main Block, on the Left of Canteen Gate. Open 8 AM - 6 PM." },
  CANTEEN_GATE:  { name: "Canteen Gate", floor: "Behind Main Block", lat: 12.92472, lng: 77.57862, desc: "Gate behind Engineering Main Block (Canteen on Left, ATM on Right)." },
  ATM:           { name: "Campus ATM", floor: "Behind Main (Right)", lat: 12.92470, lng: 77.57868, desc: "Behind Main Block, on the Right of Canteen Gate. Open 24/7." },

  // Dedicated Lift / Elevator Nodes (Basement -1 to 3rd Floor Terrace)
  LIFT_B:        { name: "Main Building Lift (Basement)", floor: "Basement (-1)", lat: 12.92485, lng: 77.57845, desc: "Elevator access in Basement (-1) connecting all floors up to 3rd Floor Terrace." },
  LIFT_GF:       { name: "Main Building Lift (Ground Floor)", floor: "Ground Floor", lat: 12.92485, lng: 77.57845, desc: "Elevator access on Ground Floor connecting Basement (-1) up to 3rd Floor Terrace." },
  LIFT_1F:       { name: "Main Building Lift (1st Floor)", floor: "1st Floor", lat: 12.92485, lng: 77.57845, desc: "Elevator access on 1st Floor connecting Basement (-1) up to 3rd Floor Terrace." },
  LIFT_2F:       { name: "Main Building Lift (2nd Floor)", floor: "2nd Floor", lat: 12.92485, lng: 77.57845, desc: "Elevator access on 2nd Floor connecting Basement (-1) up to 3rd Floor Terrace." },
  LIFT_3F:       { name: "Main Building Lift (3rd Floor)", floor: "3rd Floor (Terrace)", lat: 12.92485, lng: 77.57845, desc: "Top elevator stop on 3rd Floor Terrace." },

  // Basement (-1) — Left & Right Wings
  B_LEFT_CLASS:  { name: "Classrooms B001 & B006 (Left)", floor: "Basement (-1) Left", lat: 12.92485, lng: 77.57843, desc: "Basement Left Side: Lecture Classrooms B001 and B006." },
  B_PHYSICS:     { name: "Physics Lab (Left)", floor: "Basement (-1) Left", lat: 12.92485, lng: 77.57843, desc: "Engineering Physics Lab in Main Building Basement (Left Side)." },
  B_RIGHT_CLASS: { name: "Classrooms B004 & B005 (Right)", floor: "Basement (-1) Right", lat: 12.92485, lng: 77.57847, desc: "Basement Right Side: Lecture Classrooms B004 and B005." },
  B_LIBRARY:     { name: "Central Library", floor: "Basement (-1)", lat: 12.92485, lng: 77.57847, desc: "Main Library, reading room & VTU digital journals in Basement." },

  // Ground Floor
  G_OFFICE:      { name: "Admin Office & Board Room (Left)", floor: "Ground Floor", lat: 12.92485, lng: 77.57843, desc: "Ground Floor Left: Principal Office, Board Room, Admissions & Accounts." },
  G_WASHROOM:    { name: "Ground Floor Washroom", floor: "Ground Floor", lat: 12.92485, lng: 77.57845, desc: "Washroom facility on the Ground Floor." },
  G_MULTIMEDIA:  { name: "Multimedia Hall & BVJ Center (Right)", floor: "Ground Floor", lat: 12.92485, lng: 77.57847, desc: "Ground Floor Right: A/C Multimedia Seminar Hall & BVJ Science Center." },

  // 1st Floor
  F1_CHEM:       { name: "Chemistry Lab", floor: "1st Floor", lat: 12.92485, lng: 77.57843, desc: "Engineering Chemistry Lab on the 1st Floor." },
  F1_CSE:        { name: "Computer Science Lab", floor: "1st Floor", lat: 12.92485, lng: 77.57845, desc: "CSE Programming & Data Structures Lab on the 1st Floor." },
  F1_STAFF:      { name: "1st Floor Staff & Washroom", floor: "1st Floor", lat: 12.92485, lng: 77.57847, desc: "1st Floor Faculty Staffroom and Washroom." },

  // 2nd Floor — Left & Right Wings
  F2_LEFT_CLASS: { name: "Classrooms S003, S004 & S005 (Left)", floor: "2nd Floor Left", lat: 12.92485, lng: 77.57843, desc: "2nd Floor Left Side: Engineering Classrooms S003, S004, and S005." },
  F2_RIGHT_CLASS:{ name: "Classrooms S01-A & S01-B (Right)", floor: "2nd Floor Right", lat: 12.92485, lng: 77.57847, desc: "2nd Floor Right Side: Engineering Classrooms S01-A and S01-B." },
  F2_STAFF:      { name: "2nd Floor Staff & Washroom", floor: "2nd Floor", lat: 12.92485, lng: 77.57845, desc: "2nd Floor Faculty Staffroom and Washroom." },

  // 3rd Floor (Top)
  F3_TERRACE:    { name: "3rd Floor Terrace", floor: "3rd Floor (Top)", lat: 12.92485, lng: 77.57845, desc: "Open Terrace on the 3rd Floor of Engineering Main Building." },

  // Rear & Adjacent Blocks
  BACK_GATE:     { name: "Back Gate (Rear)", floor: "Rear Access", lat: 12.92578, lng: 77.57902, desc: "Rear gate opening directly in front of the MCA Block." },
  MCA_BLOCK:     { name: "MCA Block (3rd Sem Class & Lab)", floor: "In Front of Back Gate", lat: 12.92555, lng: 77.57865, desc: "3rd Sem classrooms, Staffroom (Right) & MCA Computer Labs." },
  SPORTS_ROOM:   { name: "Sports Room & Washroom", floor: "Below MCA Block", lat: 12.92545, lng: 77.57865, desc: "Located below MCA Block: Indoor Sports equipment room and washrooms." },
  GROUND:        { name: "College Ground", floor: "Right of Campus", lat: 12.925572, lng: 77.579086, desc: "Spacious outdoor College Ground on the right side of the campus." },
  DEGREE_BLOCK:  { name: "Degree Block (Left)", floor: "Past MCA (Left)", lat: 12.92485, lng: 77.57895, desc: "Walk a few steps past MCA Block — Degree Block is on the Left." },
  PUC_BLOCK:     { name: "PUC Block (Right)", floor: "Past MCA (Right)", lat: 12.92485, lng: 77.57925, desc: "Walk a few steps past MCA Block — PUC Block is on the Right." }
};

// 2. Campus Walkways, Stairs (flat: false) & Lift Shafts (flat: true)
const edges = [
  { a: "MAIN_GATE", b: "G_OFFICE", dist: 25, flat: true },
  { a: "G_OFFICE", b: "G_WASHROOM", dist: 12, flat: true },
  { a: "G_WASHROOM", b: "G_MULTIMEDIA", dist: 15, flat: true },
  { a: "G_OFFICE", b: "LIFT_GF", dist: 10, flat: true },
  { a: "G_WASHROOM", b: "LIFT_GF", dist: 8, flat: true },
  { a: "G_MULTIMEDIA", b: "CANTEEN_GATE", dist: 22, flat: true },
  { a: "CANTEEN_GATE", b: "CANTEEN", dist: 10, flat: true },
  { a: "CANTEEN_GATE", b: "ATM", dist: 10, flat: true },

  // Dedicated Lift Shaft (Basement -1 <-> GF <-> 1F <-> 2F <-> 3F Terrace)
  { a: "LIFT_B", b: "LIFT_GF", dist: 12, flat: true },
  { a: "LIFT_GF", b: "LIFT_1F", dist: 12, flat: true },
  { a: "LIFT_1F", b: "LIFT_2F", dist: 12, flat: true },
  { a: "LIFT_2F", b: "LIFT_3F", dist: 12, flat: true },

  // Basement (-1) corridors & Stairs
  { a: "LIFT_B", b: "B_LEFT_CLASS", dist: 10, flat: true },
  { a: "B_LEFT_CLASS", b: "B_PHYSICS", dist: 10, flat: true },
  { a: "LIFT_B", b: "B_RIGHT_CLASS", dist: 10, flat: true },
  { a: "B_RIGHT_CLASS", b: "B_LIBRARY", dist: 10, flat: true },
  { a: "G_OFFICE", b: "B_PHYSICS", dist: 18, flat: false },

  // 1st Floor corridors & Stairs
  { a: "LIFT_1F", b: "F1_CHEM", dist: 10, flat: true },
  { a: "F1_CHEM", b: "F1_CSE", dist: 15, flat: true },
  { a: "F1_CSE", b: "F1_STAFF", dist: 12, flat: true },
  { a: "LIFT_1F", b: "F1_CSE", dist: 10, flat: true },
  { a: "G_OFFICE", b: "F1_CHEM", dist: 18, flat: false },

  // 2nd Floor corridors & Stairs
  { a: "LIFT_2F", b: "F2_LEFT_CLASS", dist: 10, flat: true },
  { a: "LIFT_2F", b: "F2_RIGHT_CLASS", dist: 10, flat: true },
  { a: "F2_LEFT_CLASS", b: "F2_STAFF", dist: 12, flat: true },
  { a: "F2_RIGHT_CLASS", b: "F2_STAFF", dist: 12, flat: true },
  { a: "F1_CHEM", b: "F2_LEFT_CLASS", dist: 18, flat: false },

  // 3rd Floor Terrace & Stairs
  { a: "LIFT_3F", b: "F3_TERRACE", dist: 8, flat: true },
  { a: "F2_STAFF", b: "F3_TERRACE", dist: 18, flat: false },

  // Rear Campus & Adjacent Blocks
  { a: "CANTEEN_GATE", b: "MCA_BLOCK", dist: 45, flat: true },
  { a: "BACK_GATE", b: "MCA_BLOCK", dist: 15, flat: true },
  { a: "MCA_BLOCK", b: "SPORTS_ROOM", dist: 12, flat: true },
  { a: "MCA_BLOCK", b: "GROUND", dist: 35, flat: true },
  { a: "MCA_BLOCK", b: "DEGREE_BLOCK", dist: 30, flat: true },
  { a: "DEGREE_BLOCK", b: "PUC_BLOCK", dist: 20, flat: true }
];

// 3. Populate Dropdowns & Facility Directory
const startSel = document.getElementById("start");
const endSel = document.getElementById("end");
const listEl = document.getElementById("facilityList");

Object.keys(nodes).forEach(key => {
  let label = nodes[key].name + " (" + nodes[key].floor + ")";
  startSel.add(new Option(label, key));
  endSel.add(new Option(label, key));
});
startSel.value = "MAIN_GATE";
endSel.value = "F2_LEFT_CLASS";

function renderFacilities(filter = "") {
  listEl.innerHTML = "";
  Object.keys(nodes).forEach(key => {
    let n = nodes[key];
    if (n.name.toLowerCase().includes(filter.toLowerCase()) ||
        n.floor.toLowerCase().includes(filter.toLowerCase()) ||
        n.desc.toLowerCase().includes(filter.toLowerCase())) {
      let li = document.createElement("li");
      li.innerHTML = "<strong>" + n.name + "</strong> <span class='badge'>" + n.floor + "</span><br><small>" + n.desc + "</small>";
      li.onclick = () => {
        focusMap(n.lat, n.lng);
        document.getElementById("facilityInfo").innerHTML =
          "<b>" + n.name + "</b> (" + n.floor + ")<br>" + n.desc + "<br><small>GPS: " + n.lat + ", " + n.lng + "</small>";
      };
      listEl.appendChild(li);
    }
  });
}
renderFacilities();

document.getElementById("searchBox").addEventListener("input", e => renderFacilities(e.target.value));

// 4. Shortest Path Finder using First-In, First-Out (FIFO) Queue (1BCS305)
function findRoute() {
  let start = startSel.value;
  let end = endSel.value;
  let avoidStairs = document.getElementById("avoidStairs").checked;

  if (start === end) {
    document.getElementById("output").innerHTML = "You are already at <b>" + nodes[start].name + "</b>.";
    focusMap(nodes[start].lat, nodes[start].lng);
    return;
  }

  let queue = [[start]];
  let visited = new Set([start]);
  let foundPath = null;

  while (queue.length > 0) {
    let path = queue.shift();
