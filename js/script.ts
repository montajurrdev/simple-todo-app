const title = document.querySelector<HTMLInputElement>("#title");
const details = document.querySelector<HTMLTextAreaElement>("#details");
// const fileInp = document.querySelector<HTMLInputElement>("#file-input");
const addTaskBtn = document.querySelector<HTMLButtonElement>("#addTask");
const taskContent = document.querySelector<HTMLDivElement>(".taskContent");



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
    <p id="cardDetals" class="mt-1 text-muted-foreground-1">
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
    })
}

if(taskContent){
  taskContent.addEventListener('click', (e)=>{
    const target = e.target as HTMLElement

    if(target.tagName === 'BUTTON'){
      target.closest('.task')?.remove()
    }
    const title = target.closest('#cardTitle')
    const details = target.closest("#cardDetails");

    
    

  })
}

