const title = document.querySelector<HTMLInputElement>("#title");
const details = document.querySelector<HTMLTextAreaElement>("#details");
// const fileInp = document.querySelector<HTMLInputElement>("#file-input");
const addTaskBtn = document.querySelector<HTMLButtonElement>("#addTask");
const taskContent = document.querySelector<HTMLDivElement>(".taskContent");


const handleShowBtn = document.querySelector<HTMLButtonElement>("#handleShow");
const handleCloseBtn = document.querySelector<HTMLButtonElement>("#handleClose");
const showCard = document.querySelector<HTMLDivElement>("#show");

if(handleShowBtn){
  handleShowBtn.addEventListener('click', ()=>{
    showCard!.style.display = "block"
    handleShowBtn!.style.display = "none"

  })
}
if(handleCloseBtn){
  handleCloseBtn.addEventListener('click', ()=>{
    showCard!.style.display = "none"
    handleShowBtn!.style.display = "block";

  })
}

if(addTaskBtn){
    addTaskBtn.addEventListener('click', ()=>{
           const taskTitle = title?.value;
       const taskDetails = details?.value;
    //    const taskFile = fileInp?.value;

       if(taskContent){
        taskContent.insertAdjacentHTML(
          "afterbegin",
          `    <div class="task">
        <div class="flex flex-col bg-card border border-card-line shadow-2xs rounded-xl">
  <div class="  p-4 sm:p-6">
    <h3 id="cardTitle" class="font-semibold text-foreground">
      ${taskTitle}
    </h3>
    <p id="cardDetails" class="mt-1 text-muted-foreground-1">
      ${taskDetails}
    </p>
    <p class="mt-5 text-xs text-muted-foreground-1">
      Last updated <span id="lastUpdate">5</span> mins ago
    </p>
  </div>

  <div class="mt-10">
    <button type="button" class="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg bg-primary border border-primary-line text-primary-foreground hover:bg-primary-hover focus:outline-hidden focus:bg-primary-hover disabled:opacity-50 disabled:pointer-events-none">
    delete
  </button>
</div>


</div>
    </div>`,
        );

        
       }

       title!.value = "";
       details!.value = "";
       showCard!.style.display = "none";
       handleShowBtn!.style.display = "block";
       
    })
}

if(taskContent){
  taskContent.addEventListener('click', (e)=>{
    const target = e.target as HTMLElement

    if(target.tagName === 'BUTTON'){
      target.closest('.task')?.remove()
      return;
    }


    // edit task 
const task = target.closest('.task')

if(task){
  const cardTitle = task.querySelector('#cardTitle');
  const cardDetails = task.querySelector('#cardDetails')
  
  showCard!.style.display = "block"
  title!.value = cardTitle?.textContent || "";
  details!.value = cardDetails?.textContent || "";

  task.remove()
}
    

  })
}

