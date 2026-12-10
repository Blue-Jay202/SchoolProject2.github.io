// Homepage-only welcome popup. It is intentionally not loaded by other pages.
window.addEventListener('load', function () {
  window.setTimeout(function () {
    window.alert('Welcome to the James Webb Space Telescope Explorer! Discover how Webb was built and what it studies today.');
  }, 250);
});

// Student-written interactive function: responds to the visitor's chosen topic.
function exploreTopic() {
  var field = document.getElementById('topicInput');
  var output = document.getElementById('answerBox');
console.log("function");
  output.textContent="test";
  var topic = field.value.trim().toLowerCase();
  var facts = {
    galaxies: 'Webb observes distant galaxies in infrared light to learn how early galaxies formed and evolved.',
    planets: 'Webb studies planets beyond our solar system and can analyze the gases in some exoplanet atmospheres.',
    stars: 'Webb peers through cosmic dust to investigate young stars and the disks where planets may form.',
    telescope: 'Webb uses a 6.5-meter segmented mirror, four science instruments, and a five-layer sunshield.',
    infrared: 'Infrared light lets Webb detect very distant galaxies and see regions hidden by clouds of dust.'
  };
  if (!topic) {
    output.textContent = "Please enter a topic first.";
    return;
  }

  output.textContent = Object.hasOwn(facts, topic)
    ? facts[topic]
    : "What are you doing? I didn't list that as a topic.";
}