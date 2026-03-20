let count = 0;
const btn = document.getElementById("actionBtn");
const status = document.getElementById("status");

btn.addEventListener("click", performAction);

function performAction()
{
    count++;

    // Feedback-add yellow click effect
    btn.classList.add("click-feedback");

    setTimeout(()=>{
        btn.classList.remove("click-feedback");
    }, 2000);

    // Update status with count
    status.textContent = `✅ Processed ${count} time${count !== 1 ? 's' : ''}`;

    //counter constratint and signifier.
    if(count>2){
        btn.disabled = true;
        btn.classList.add("constrained", "disabled-signifier");

        status.textContent =  `⛔ Limit reached (${count} clicks max)`;
        status.style.borderColor = '#dc3545';
    }
}