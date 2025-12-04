  const inputBox = document.getElementById("input-box");
    const listContainer = document.getElementById("list-container");

    function addTask(){
      if(inputBox.value === ''){
        alert("You must write something!");
      }
      else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
        showToast("Task added successfully", "success");
      }
      inputBox.value = "";
      saveData();
     }

    listContainer.addEventListener("click", function(e){
      if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        if(e.target.classList.contains("checked")){
          showToast("You have completed the task", "complete");
        }
        saveData();
     }
      else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        showToast("The task have been removed", "error");
        saveData();
      }
    }, false);

    function saveData(){
      localStorage.setItem("data", listContainer.innerHTML);
    }

    function showList(){
      listContainer.innerHTML = localStorage.getItem("data");
    }

    function showToast(message, type){
      const toast = document.createElement("div");
      toast.classList.add("toast");
      if(type){
        toast.classList.add(type);
      }
      toast.innerHTML = message;
      document.getElementById("toastBox").appendChild(toast);

      setTimeout(()=>{
        toast.remove();
      },3000);
    }

    function updateTaskCounts(){
      const allTasks = document.querySelectorAll("#list-container li");
      const total = allTasks.length;

      const remaining = Array.from(allTasks).filter(task => !task.classList.contains("checked")).length;
      const done = Array.from(allTasks).filter(task => task.classList.contains("checked")).length;
      document.getElementById("total-tasks").innerHTML = total;
      document.getElementById("tasks-left").innerHTML = remaining;
      document.getElementById("tasks-done").innerHTML = done;
    }
    showList();
    updateTaskCounts();
