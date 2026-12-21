const list=document.getElementById("infi-list");
let count=list.children.length;

function addItems(nums) {
	for(let i=0;i<nums;i++){
		count++;
		const li=document.createElement("li");
		li.textContent= `Item ${count}`;
		list.appendChild(li);
	}
}

list.addEventListener("scroll",()=>{
	if(list.scrollTop + list.clientHeight>=list.scrollHeight-1){
		addItems(2);
	}
})

