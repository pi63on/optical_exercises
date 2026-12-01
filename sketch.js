let leafletMap;
let canvas;
let agent;
let currentPlace;
let currentPoint = 0;

let lastInteraction = 0;

let pointerFlag = false;

let locations = [
  [
    'train nad tunel',
    48.17564069390013,
    17.12328672409058
  ],
  [
    'cubus top lease',
    48.15312429910389,
    17.118201401645358
  ],
  [
    'dvojtien',
    48.16047868364396,
    17.122342586517338
  ],

  [
    'washing with light',
    48.183993536487385,
    17.13255643844605
  ],

  [
    'Bajkalska',
    48.16432626784801,
    17.13847427991539
  ],

  [
    'tunnel sol',
    48.17608411529678,
    17.12354421615601
  ],

  ['noh',
    48.12022931, 17.11730003
  ],
  ['znievska',
    48.1031159, 17.1055673
  ],


  [
    'Ruzinov podjazd',
    48.15609829356522,
    17.14542474834423
  ],


  [
    'obchodna',
    48.14888772654541,
    17.113180160522464
  ],

  [
    'terasa Petrzalka tir',
    48.12671731305597,
    17.12112133898056
  ],

  [
    'pristavny strom',
    48.13998018565226,
    17.150530838557597
  ],
  [
    'odraz v luke',
    48.158547007735805,
    17.08357049852339
  ],
  ['kopcany',
    48.1239809, 17.1011183
  ]
]

let video1_srcs = [
  'https://www.youtube.com/embed/GeHHL8wMJD0?si=rwuUIgPrxs_yb-hg&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/qIk0CQMbZcQ?si=2WbZOKkF0TVWjuMV&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/HIC06fxcnUk?si=UXzubGMKc6RcfWZ1&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/KwciRhCt4DM?si=v5CdShcrNou6pAX7&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/UKRSqvSqKvw?si=Gg0-8bmco50vGVJr&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/ylP8VqtKaiE?si=B_UNbN6sPTFyAiOR&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/7WeIRU_RTTU?si=cXVHpKCRdJgWic7F&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/_lZNDk8CQwI?si=b58n6s1l4jPTyg92&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/cxLRVCz5AC4?si=Ek3k5hO5LuTvb0Cp&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/5TxdSAm_3M4?si=aaXC31izqlqWWRWt&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/geHqn__geuY?si=VkoZK3pVJAu7DJDe&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/NkA2s6_s3CI?si=o4IRLWo0Rl6xcuKd&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/cKLQEiyWsYQ?si=vAAxO-q56JAIHiJm&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/QVlZtQbIISo?si=znI3jJhSLjvArCPl&amp;controls=0&autoplay=1&mute=1&loop=1'
]
let video2_srcs = [
  'https://www.youtube.com/embed/Twq_GT2JSF0?si=tdEwbPZZsfb_AuMR&amp;controls=0&autoplay=1&mute=1&loop=1',
  '',
  'https://www.youtube.com/embed/Tt9UhYnvu6s?si=iqOX8HGEc-7-vLAB&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/A3y3au0fRAw?si=1MYCPmn_xsJ3e4qS&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/ftH748B5D8Q?si=hgizV3w4RT6etW6Z&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/FjKJ-64-hVY?si=JEV7QaCn8ARwEiG6&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/vt7rJaXDLdo?si=VIXrEYWbZKTJ8YOk&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/scCLSLjgRgM?si=p3RT_tPzatvremAD&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/AjpH5XfssQA?si=VXzYPwMhZ86diu3h&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/DhWw5ZLtDbs?si=yMtvnzvhIvilmsnn&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/ddhKvmr1iNU?si=QPM404c4WtQ1vkEC&amp;controls=0&autoplay=1&mute=1&loop=1',
  '',
  'https://www.youtube.com/embed/fN5FWptG7G0?si=7tkAD_tFhiNXp56X&amp;controls=0&autoplay=1&mute=1&loop=1',
  'https://www.youtube.com/embed/WuQC9Z6C3h8?si=yjLKxRv4JedwnVF9&amp;controls=0&autoplay=1&mute=1&loop=1'

]

function setup() {
  // noCursor();

  canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("p5-layer");
  canvas.elt.oncontextmenu = () => false;

  leafletMap = L.map("map").setView([48.1486, 17.1077], 13);

  let Stadia_StamenTonerLite = L.tileLayer('https://tiles.stadiamaps.com/tiles/stamen_toner_lite/{z}/{x}/{y}{r}.{ext}', {
    minZoom: 12,
    maxZoom: 15,
    attribution: '&copy; <a href="https://www.stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://www.stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    ext: 'png'
  }).addTo(leafletMap);

  // leafletMap.setMaxBounds(leafletMap.getBounds());
  agent = new Mover(width / 2, height / 2);

  textAlign(LEFT);

}

function draw() {
  clear();
  let r;
 
  //  AUTO MODE
  // if (((frameCount - lastInteraction) > 1000 && (random() > 0.999))) {
  //   currentPoint = (currentPoint + 1) % locations.length;
  //   lastInteraction = frameCount;

  //   let place = locations[currentPoint];
  //   // let myAdder = currentPoint;
  //   // document.getElementById('borderimage').src = 'images/' + myAdder + '.jpg';
  //   // document.getElementById('imageText').innerHTML = locations[myAdder][0];

  //   // openCenteredPopup('video-pages/' + myAdder + '.html', 500, 400, 'myNewWindow', myAdder);
  //   // openCenteredPopup('image-pages/' + myAdder + '.html', 500, 400, 'myImageWindow', myAdder);

  //   leafletMap.flyTo([place[1], place[2]]);
  // }

  // Zoom Control
  if (leafletMap.getZoom() > 15 || leafletMap.getZoom() < 12) {
    leafletMap.setZoom(13);
  }

  currentPlace = NaN;
  for (let i = 0; i < locations.length; i++) {
    place = locations[i]
    let myPoint = latLngToScreen(place[1], place[2]);
    // let myDist = dist(myPoint.x, myPoint.y, mouseX, mouseY);

    stroke('blue');
    if (i == currentPoint) {
      r = drawPlace(myPoint.x, myPoint.y, place, i);
    } else {
      drawPlace(myPoint.x, myPoint.y, place, i);
    }

    if (pointerFlag) {
      requestPointerLock();
    }


    //checks if close to some point
    // if (myDist < 30) {
    //   agent.applyForce(agent.seek(createVector(myPoint.x, myPoint.y))); // move marker
    //   currentPlace = i;
    // }

  }
  let myPlace = latLngToScreen(locations[currentPoint][1], locations[currentPoint][2]);

  agent.applyForce(agent.seek(createVector(myPlace.x, myPlace.y))); // move marker
  // console.log(currentPlace);
  // floating marker behavior
  agent.checkEdges();
  agent.update();
  agent.show(r);

  // show mouse position
  // noFill();
  // stroke('black');
  // circle(mouseX, mouseY, 60);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function latLngToScreen(lat, lng) {
  return leafletMap.latLngToContainerPoint([lat, lng]);
}
function containerPointToLatLng(x, y) {
  return leafletMap.containerPointToLatLng([x, y]);
}

function drawPlace(x, y, place, indy) {
  let r = 20 + map(sin(frameCount / 100 + indy / 10), -1, 1, 0, 10);



  push();
  if (indy == currentPoint) {
    strokeWeight(2);
    stroke(255, 190, 61);
    // line(0, height/2, width, height/2);
    // line(width/2, 0, width/2, height);
    fill(255, 183, 0, 100);

  } else {
    stroke('black');
    noFill();
  }
  strokeWeight(1.5);
  circle(x, y, r);
  // line(x-r/2, y, x+r/2, y);
  // line(x, y-r/2, x, y+r/2);

  // fill('blue');
  // stroke('white');
  // strokeWeight(10);
  // textSize(26);
  // text(place[0], x + 10 , y + 5 );
  pop();

  return r;
}

function mousePressed() {
  lastInteraction = frameCount;
  let place = locations[currentPoint];
  // leafletMap.flyTo([place[1], place[2]]);
  // leafletMap.panTo([place[1], place[2]]);
  let myZoom = leafletMap.getZoom();

  if (mouseButton === LEFT && (!(myZoom > 14))) {
    leafletMap.flyTo([place[1], place[2]], myZoom + 1)
  } else if (mouseButton === RIGHT && (!(myZoom < 13))) {
    leafletMap.flyTo([place[1], place[2]], myZoom - 1)
  }
}


// function mousePressed() {
//   console.log('pressed', currentPlace);
//   if (currentPlace == NaN) {
//     // console.log('nan place')
//   } else if (!(isNaN(currentPlace))) {
//     // console.log('current place', currentPlace);
//     let myAdder = currentPlace;
//     // document.getElementById('borderimage').src = 'images/' + myAdder + '.jpg';
//     // document.getElementById('imageText').innerHTML = locations[myAdder][0];
//     openCenteredPopup('video-pages/' + myAdder + '.html', 500, 400, 'myNewWindow', myAdder);
//     openCenteredPopup('image-pages/' + myAdder + '.html', 500, 400, 'myImageWindow', myAdder);
//   }
// }

function mouseWheel(event) {
  lastInteraction = frameCount;
  // leafletMap.setView([place[1], place[2]]);
  if (event.delta > 0) {
    currentPoint = (currentPoint + 1) % locations.length;
  } else if (event.delta < 0 && (currentPoint != 0)) {
    currentPoint = (currentPoint - 1) % locations.length;
  } else if (event.delta < 0 && (currentPoint == 0)) {
    currentPoint = locations.length - 1;
  }
  let place = locations[currentPoint];
  let myAdder = currentPoint;

  // change up image
  document.getElementById('borderimage').src = 'images/' + myAdder + '.jpg';
  // document.getElementById('imageText').innerHTML = locations[myAdder][0];
  // change up video
  document.getElementById('video1').src = video1_srcs[myAdder]  ;
  document.getElementById('video2').src = video2_srcs[myAdder]  ;
  // openCenteredPopup('video-pages/' + myAdder + '.html', 500, 500, 'myNewWindow', myAdder);
  // openCenteredPopup('image-pages/' + myAdder + '.html', 500, 400, 'myImageWindow', myAdder);  

  leafletMap.flyTo([place[1], place[2]]);
  // leafletMap.panTo([place[1], place[2]]);
  return false
}

function keyPressed() {
  lastInteraction = frameCount;
  // leafletMap.setView([place[1], place[2]]);
  if (key == "ArrowUp") {
    currentPoint = (currentPoint + 1) % locations.length;
  } else if (key == "ArrowDown" && (currentPoint != 0)) {
    currentPoint = (currentPoint - 1) % locations.length;
  } else if (key == "ArrowDown" && (currentPoint == 0)) {
    currentPoint = locations.length - 1;
  }
  let place = locations[currentPoint];
  let myAdder = currentPoint;

  // change up image
  document.getElementById('borderimage').src = 'images/' + myAdder + '.jpg';
  // document.getElementById('imageText').innerHTML = locations[myAdder][0];
  // change up video
  document.getElementById('video1').src = video1_srcs[myAdder]  ;
  document.getElementById('video2').src = video2_srcs[myAdder]  ;
  // openCenteredPopup('video-pages/' + myAdder + '.html', 500, 500, 'myNewWindow', myAdder);
  // openCenteredPopup('image-pages/' + myAdder + '.html', 500, 400, 'myImageWindow', myAdder);  

  leafletMap.flyTo([place[1], place[2]]);
  // leafletMap.panTo([place[1], place[2]]);
  return false
}

// function doubleClicked() {
//   requestPointerLock();
//   pointerFlag = true;
// }

function mouseMoved() {
  return false;
}

// popup details
function openCenteredPopup(url, width, height, windowName = "customPopup", vidIndex) {
  // Calculate left and top positions to center the popup
  const left = - screen.availWidth;
  const top = (screen.availHeight - height) / 2;

  // Define popup features (comma-separated, no spaces!)
  const features = [
    `width=${width}`,
    `height=${height}`,
    `left=${left}`,
    `top=${top}`,
    "toolbar=no", // Hide toolbar
    "location=no", // Hide address bar
    "status=no", // Hide status bar
    "menubar=no", // Hide menu bar
    "scrollbars=yes", // Show scrollbars if needed
    "resizable=yes" // Allow resizing
  ].join(",");

  // Open the popup
  return window.open(url, windowName, features);
}
