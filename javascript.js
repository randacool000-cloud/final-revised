var prevScrollpos = window.pageYOffset;
window.onscroll = function() {
  var currentScrollPos = window.pageYOffset;
  if (prevScrollpos > currentScrollPos) {
    document.getElementById("introSection").style.top = "0";
  } else {
    document.getElementById("introSection").style.top = "-150px";
  }
  prevScrollpos = currentScrollPos;
}
function openPopUp(clickedDiv) {
    var descDiv = clickedDiv.querySelector('.desc');
    var horseName = '';
        if (descDiv) {
                horseName = descDiv.textContent.trim();
        }
    console.log(horseName);
    if (horseName == "Brook Supreme") {
        document.getElementById("summaryPopUp").innerHTML = `<h1>Brook Supreme</h1>
        <p>Brook Supreme (1970–1993) was a renowned American Saddlebred horse known for his OUTSTANDING show career. By his (unfortunate D:)passing, Brook had won MUTLTIPLE World Championships and was celebrated for his elegance, high-stepping gait, and charisma down in the ring! This big guy's (debatably the TALLEST horse.) success helped elevate the popularity of his very own breed! Even years upon YEARS later, Brook remains loved by many who appreciate horses..</p>
        <img src="brooktitle.jpg" width="500" height="350">
        <div id="closePopUp" onclick="closePopUp()">Yeigh! (As opposed to <em>neigh</em>...)</div>`;
    } else if (horseName == "Bucephalus") {
        document.getElementById("summaryPopUp").innerHTML = `<h1>Bucephalus</h1>
        <p>Bucephalus (1970–1993) was <em>ALEXANDER THE GREAT'S</em> iconic horse, while I'm not sure HOWWW true this is, it's said that NO ONE was able to tame Bucey until Alexander came along! Apparently the little (little?) guy was scared of his shadow, so Alex turned him to the sun, avoiding his fear! AWHHH! :D</p>
        <img src="bucephtitle.webp" width="500" height="350">
        <div id="closePopUp" onclick="closePopUp()">Yeigh! (As opposed to <em>neigh</em>...)</div>`;
    } else if (horseName == "Old Billy") {
        document.getElementById("summaryPopUp").innerHTML = `<h1>Old Billy</h1>
        <p>Old Billy (1760–1822) holds the record for the longest-living horse, reaching the age of SIXTY-TWO!!! Born all the way in ENGLAND, he worked as a barge horse, basically pullin' barges along canals. His long life is said to stem from his calm temperament and the care he received throughout his life (SWEET!!!). Old Billy's skeleton is preserved and displayed at the Manchester Museum in England (not as sweet...), serving as a testament to his remarkable lifespan and the history of horses as a whole.</p>
        <img src="obillytitle.jpg" width="500" height="350">
        <div id="closePopUp" onclick="closePopUp()">Yeigh! (As opposed to <em>neigh</em>...)</div>`;
    } else if (horseName == "Secretariat") {
        document.getElementById("summaryPopUp").innerHTML = `<h1>Secretariat</h1>
        <p>Secretariat (1970–1989) is widely regarded as one of the greatest racehorses in history. He won the Triple Crown in 1973, setting records in THREE different major races! And as of now, I don't think any of said records have been broken! He was one of the fastest according to my research, reaching speeds up to FORTY-NINE and a half miles per hour. For comparison, Usain Bolt only goes around TWENTY-SEVEN! Wow. A-NEIGH-zing..heh. please laugh.</p>
        <img src="sectitle.webp" width="500" height="350">
        <div id="closePopUp" onclick="closePopUp()">Yeigh! (As opposed to <em>neigh</em>...)</div>`;
    } else if (horseName == "Thumbelina") {
        document.getElementById("summaryPopUp").innerHTML = `<h1>Thumbelina</h1>
        <p>THUMBELINA! This cute lil' teddy bear of a horse <em>was</em> (2001-2018) the smallest horse ever recorded! She was DWARVED by almost any other <a href= "thumbsfriend.webp" target = "_blank">horses</a>, heck, even <a href="thumbsdogfriend.jpg" target = "_blank">DOGS</a> towered over her! Cute still though :D</p>
        <img src="thumbtitle.jpg" width="500" height="350">
        <div id="closePopUp" onclick="closePopUp()">Yeigh! (As opposed to <em>neigh</em>...)</div>`;
    }
    document.getElementById("summaryPopUp").style.display = "block";
}
function closePopUp() {
    document.getElementById("summaryPopUp").style.display = "none";
}

