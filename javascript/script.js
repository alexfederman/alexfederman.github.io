let goldenGateCaptionEl = document.getElementById("goldengatebridge-caption");
let goldenGateImageEl = document.getElementById("goldengatebridge-image");
let steeringWheelCaptionEl = document.getElementById("steeringwheel-caption");
let steeringWheelImageEl = document.getElementById("steeringwheel-image");
let sunsetCaptionEl = document.getElementById("sunset-caption");
let sunsetImageEl = document.getElementById("sunset-image");

goldenGateImageEl.addEventListener("click", function() {
    goldenGateCaptionEl.hidden = !goldenGateCaptionEl.hidden;
});
steeringWheelImageEl.addEventListener("click", function() {
    steeringWheelCaptionEl.hidden = !steeringWheelCaptionEl.hidden;
});
sunsetImageEl.addEventListener("click", function() {
    sunsetCaptionEl.hidden = !sunsetCaptionEl.hidden;
});