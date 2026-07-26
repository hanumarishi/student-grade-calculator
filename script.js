const box=document.getElementById('marks');
for(let i=1;i<=5;i++){box.innerHTML+=`<input type="number" id="m${i}" placeholder="Subject ${i} Marks" min="0" max="100">`;}
function calculate(){
 let total=0;
 for(let i=1;i<=5;i++){
  let v=Number(document.getElementById('m'+i).value);
  if(v<0||v>100||isNaN(v)){alert('Enter valid marks');return;}
  total+=v;
 }
 let per=total/5,grade='F',status='Fail';
 if(per>=90)grade='A+'; else if(per>=80)grade='A'; else if(per>=70)grade='B'; else if(per>=60)grade='C'; else if(per>=50)grade='D';
 if(per>=50)status='Pass';
 document.getElementById('result').innerHTML=`<h3>${document.getElementById('name').value||'Student'}</h3>
 <p>Total: ${total}/500</p><p>Percentage: ${per.toFixed(2)}%</p><p>Grade: ${grade}</p><p>Status: ${status}</p>`;
}
function resetForm(){location.reload();}