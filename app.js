function search() {
  const docId = document.getElementById("docId").value;
  const topk = document.getElementById("topk").value;
  const threshold = document.getElementById("threshold").value;

  fetch(`/query?doc_id=${docId}&topk=${topk}&threshold=${threshold}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("output").textContent =
        JSON.stringify(data, null, 2);
    });
}
