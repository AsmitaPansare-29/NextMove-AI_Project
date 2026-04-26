//Save task and go to result page
function saveTasks() {

  const t1 = document.getElementById("task1").value;
  const t2 = document.getElementById("task2").value;
  const t3 = document.getElementById("task3").value;

  // store tasks in browser storage
  localStorage.setItem(
    "tasks",
    JSON.stringify([t1, t2, t3])
  );

  // move to result page
  window.location.href = "result.html";
}
//Run AI on result page

async function runAI() {

  const resultBox = document.getElementById("result");

  // if not on result page → stop
  if (!resultBox) return;

  // get saved tasks
  const tasks = JSON.parse(localStorage.getItem("tasks"));

  if (!tasks) {
    resultBox.innerText = "No tasks found.";
    return;
  }

  // show loading text
  resultBox.innerHTML = "🤖 AI is analyzing your tasks...";

  await new Promise(resolve => setTimeout(resolve, 1500));
  
  try {

    
    const response = await fetch("http://localhost:3000/ask-ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        tasks: tasks
      })
    });

    const data = await response.json();

    // display AI result
    resultBox.innerText = data.reply;

  } catch (error) {
    console.error(error);
    resultBox.innerText = "⚠️ Could not connect to AI server.";
  }
}

runAI();