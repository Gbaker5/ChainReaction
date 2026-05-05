
async function wordCreation() {
  const res = await fetch("http://localhost:3001/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: "Tell me something cool",
    }),
  });

  const data = await res.json();
  console.log(data);
}

wordCreation();