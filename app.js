
(function(){
var WA_NUMBER = "263786284874";
var items = Array.prototype.slice.call(document.querySelectorAll('.book-item'));
var listEl = document.getElementById('bookList');
var waBtn = document.getElementById('waBtn');
var clearBtn = document.getElementById('bookClear');
var noteEl = document.getElementById('bookNote');
var sizeEls = Array.prototype.slice.call(document.querySelectorAll('select[data-size]'));
var roomEls = Array.prototype.slice.call(document.querySelectorAll('input[data-rooms]'));
var dateEl = document.getElementById('bookDate');
var timeEl = document.getElementById('bookTime');
function selected(){
var out = [];
items.forEach(function(row){
var cb = row.querySelector('input[type="checkbox"]');
var qty = row.querySelector('input[type="number"]');
if(cb && cb.checked){
var n = parseInt(qty && qty.value, 10);
if(!n || n < 1) n = 1;
var nm = cb.getAttribute('data-item');
sizeEls.forEach(function(se){
if(se.getAttribute('data-size') === nm){
var sz = se.value;
nm = nm + ' (' + (sz ? sz : 'size to confirm') + ')';
}
});
var rooms = roomEls.filter(function(re){ return re.getAttribute('data-rooms') === nm; });
if(rooms.length){
var parts = [];
rooms.forEach(function(re){
var c = parseInt(re.value, 10);
if(!c || c < 0) c = 0;
if(c > 0){
var label = re.getAttribute('data-room');
parts.push(c + ' ' + label + (c === 1 ? '' : 's'));
}
});
nm = nm + ' (' + (parts.length ? parts.join(', ') : 'room counts to confirm') + ')';
}
out.push({ name: nm, qty: n });
}
});
return out;
}
function render(){
var sel = selected();
if(sel.length === 0){
listEl.innerHTML = '<li class="empty">Nothing selected yet.</li>';
} else {
listEl.innerHTML = sel.map(function(s){
return '<li><span>' + s.name + '</span><b>\u00d7 ' + s.qty + '</b></li>';
}).join('');
}
items.forEach(function(row){
var cb = row.querySelector('input[type="checkbox"]');
row.classList.toggle('is-on', !!(cb && cb.checked));
});
var note = noteEl ? noteEl.value.trim() : "";
var msg;
if(sel.length === 0){
msg = "Hello DeepCleaners Harare, I'd like a quote for deep cleaning.";
} else {
msg = "Hello DeepCleaners Harare, I'd like a quote for deep cleaning:\n\n" +
sel.map(function(s){ return "\u2022 " + s.name + " \u00d7 " + s.qty; }).join("\n");
}
var date = dateEl ? dateEl.value : "";
var time = timeEl ? timeEl.value : "";
if(date || time){
var when = [];
if(date){
var parts = date.split("-");
var d = new Date(parseInt(parts[0],10), parseInt(parts[1],10) - 1, parseInt(parts[2],10));
var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
when.push(days[d.getDay()] + " " + d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear());
}
if(time) when.push(time);
msg += "\n\nPreferred date & time: " + when.join(", ");
}
if(note){
msg += "\n\nNote: " + note;
}
msg += "\n\nPlease let me know the price and availability.";
waBtn.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
}
items.forEach(function(row){
var cb = row.querySelector('input[type="checkbox"]');
var qty = row.querySelector('input[type="number"]');
if(cb) cb.addEventListener('change', render);
if(qty) qty.addEventListener('input', function(){
var n = parseInt(qty.value, 10);
if(!n || n < 1) qty.value = 1;
render();
});
Array.prototype.forEach.call(row.querySelectorAll('.qty-btn'), function(btn){
btn.addEventListener('click', function(e){
e.preventDefault();
var n = parseInt(qty.value, 10) || 1;
n += parseInt(btn.getAttribute('data-step'), 10);
if(n < 1) n = 1;
qty.value = n;
render();
});
});
});
sizeEls.forEach(function(se){ se.addEventListener('change', render); });
roomEls.forEach(function(re){
re.addEventListener('input', function(){
var c = parseInt(re.value, 10);
if(!c || c < 0) re.value = 0;
render();
});
});
if(noteEl) noteEl.addEventListener('input', render);
if(dateEl) dateEl.addEventListener('change', render);
if(timeEl) timeEl.addEventListener('change', render);
if(clearBtn){
clearBtn.addEventListener('click', function(){
items.forEach(function(row){
var cb = row.querySelector('input[type="checkbox"]');
var qty = row.querySelector('input[type="number"]');
if(cb) cb.checked = false;
if(qty) qty.value = 1;
});
sizeEls.forEach(function(se){ se.value = ''; });
roomEls.forEach(function(re){ re.value = 0; });
if(noteEl) noteEl.value = '';
if(dateEl) dateEl.value = '';
if(timeEl) timeEl.value = '';
render();
});
}
render();
})();
