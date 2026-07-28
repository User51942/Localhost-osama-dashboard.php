function addItem(){
const num=document.getElementById('itemNum').value.trim();
const name=document.getElementById('itemName').value.trim();
const price=parseFloat(document.getElementById('itemPrice').value);
const discount=parseFloat(document.getElementById('itemDiscount').value)||0;
if(num===''||name===''||isNaN(price)||price<0||discount<0){alert('الرجاء إدخال بيانات الدواء والسعر بشكل صحيح!');return;}
if(discount>price){alert('لا يمكن أن يكون الخصم أكبر من السعر.');return;}
const total=price-discount;
const tbody=document.querySelector('#pharmacyTable tbody');
const row=tbody.insertRow();
row.innerHTML=`<td>${escapeHtml(num)}</td><td>${escapeHtml(name)}</td><td>${price.toFixed(2)}</td><td>${discount.toFixed(2)}</td><td class="row-total">${total.toFixed(2)}</td><td><button class="delete-btn" onclick="deleteRow(this)">حذف</button></td>`;
updateGrandTotal();
document.getElementById('itemNum').value='';
document.getElementById('itemName').value='';
document.getElementById('itemPrice').value='';
document.getElementById('itemDiscount').value='0';
}
function deleteRow(button){button.closest('tr').remove();updateGrandTotal();}
function updateGrandTotal(){let total=0;document.querySelectorAll('.row-total').forEach(x=>total+=parseFloat(x.textContent)||0);document.getElementById('grandTotal').textContent=total.toFixed(2);}
function escapeHtml(text){const d=document.createElement('div');d.textContent=text;return d.innerHTML;}
