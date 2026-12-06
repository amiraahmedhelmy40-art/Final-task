document.getElementById("welcomeBtn").addEventListener("click", function () {
  const msg = "أهلاً بكِ في صفحتنا البحثية! نتمنى لكِ قراءة ممتعة.";
  document.getElementById("welcomeMsg").textContent = msg;
  alert(msg);
});
