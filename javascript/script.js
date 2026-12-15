let goldenGateCaptionEl = document.getElementById("goldengatebridge-caption");
let goldenGateImageEl = document.getElementById("goldengatebridge-image");
let steeringWheelCaptionEl = document.getElementById("steeringwheel-caption");
let steeringWheelImageEl = document.getElementById("steeringwheel-image");
let sunsetCaptionEl = document.getElementById("sunset-caption");
let sunsetImageEl = document.getElementById("sunset-image");
let images = {goldenGateImageEl, steeringWheelImageEl, sunsetImageEl}
    let captions = [goldenGateCaptionEl, steeringWheelCaptionEl, sunsetCaptionEl];
};


goldenGateImageEl.addEventListener("click", function() {
    goldenGateCaptionEl.hidden = !goldenGateCaptionEl.hidden;
});
steeringWheelImageEl.addEventListener("click", function() {
    steeringWheelCaptionEl.hidden = !steeringWheelCaptionEl.hidden;
});
sunsetImageEl.addEventListener("click", function() {
    sunsetCaptionEl.hidden = !sunsetCaptionEl.hidden;
});

    for (let i = 0; i < images.length; i++) {
    images[i].addEventListener("click", function() {
        captions[i].hidden = !captions[i].hidden;
    });
}


document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        goldenGateCaptionEl.hidden = true;
        steeringWheelCaptionEl.hidden = true;
        sunsetCaptionEl.hidden = true;
    }



});