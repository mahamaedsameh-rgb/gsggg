const products = {
  black:{name:"أسود",english:"BLACK",image:"assets/hoodie-black.jpeg"},
  white:{name:"أبيض",english:"WHITE",image:"assets/hoodie-white.jpeg"},
  gray:{name:"رمادي",english:"CHARCOAL",image:"assets/hoodie-gray.jpeg"},
  burgundy:{name:"برجندي",english:"BURGUNDY",image:"assets/hoodie-burgundy.jpeg"}
};
let selectedColor = "black";
let selectedSize = "L";
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];

window.addEventListener("load",()=>{
  setTimeout(()=>{
    $("#intro").classList.add("hide");
    $("#siteShell").classList.add("ready");
  },2350);
});

function goToPage(id){
  const current=$(".page.active");
  if(current && current.id===id) return;
  if(current){current.classList.remove("active");}
  const next=document.getElementById(id);
  next.classList.add("active");
  $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.target===id));
  $("#mainNav")?.classList.remove("open");
  $(".main-nav").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
  if(id==="order") updateOrderCard();
}
$$("[data-target]").forEach(b=>b.addEventListener("click",()=>goToPage(b.dataset.target)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>goToPage(b.dataset.go)));
$$(".brand,.footer-brand").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();goToPage("home")}));
$("#menuToggle").addEventListener("click",()=>$(".main-nav").classList.toggle("open"));

function updateSelection(){
  $("#fitImage").classList.add("changing");
  setTimeout(()=>{
    $("#fitImage").src=products[selectedColor].image;
    $("#fitImage").classList.remove("changing");
  },180);
  $("#selectionText").textContent=`${products[selectedColor].name} / ${selectedSize}`;
  updateOrderCard();
}
function updateOrderCard(){
  $("#orderImage").src=products[selectedColor].image;
  $("#orderColor").textContent=products[selectedColor].english;
  $("#orderSize").textContent=`SIZE / ${selectedSize}`;
}
$$(".swatch").forEach(b=>b.addEventListener("click",()=>{
  selectedColor=b.dataset.color;
  $$(".swatch").forEach(x=>x.classList.toggle("selected",x===b));
  updateSelection();
}));
$$(".size-btn").forEach(b=>b.addEventListener("click",()=>{
  selectedSize=b.dataset.size;
  $$(".size-btn").forEach(x=>x.classList.toggle("selected",x===b));
  updateSelection();
}));
$("#continueOrder").addEventListener("click",()=>goToPage("order"));

const modal=$("#zoomModal");
let modalColor="black";
$$(".product-card").forEach(card=>card.addEventListener("click",()=>{
  modalColor=card.dataset.color;
  $("#modalImage").src=products[modalColor].image;
  $("#modalColor").textContent=products[modalColor].english;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}));
function closeModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
}
$("#modalClose").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
$("#modalChoose").addEventListener("click",()=>{
  selectedColor=modalColor;
  $$(".swatch").forEach(x=>x.classList.toggle("selected",x.dataset.color===selectedColor));
  updateSelection();
  closeModal();
  goToPage("sizes");
});

$("#orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=$("#customerName").value.trim();
  const phone=$("#customerPhone").value.trim();
  const address=$("#customerAddress").value.trim();
  const notes=$("#customerNotes").value.trim();
  if(!name||!phone||!address){$("#formFeedback").textContent="من فضلك كمّل البيانات المطلوبة.";return;}
  const summary=[
    "طلب جديد من ELKING STORE",
    `الاسم: ${name}`,
    `رقم الموبايل: ${phone}`,
    `العنوان: ${address}`,
    `المنتج: Basic Hoodie`,
    `اللون: ${products[selectedColor].name}`,
    `المقاس: ${selectedSize}`,
    notes?`ملاحظات: ${notes}`:""
  ].filter(Boolean).join("\\n");
  const feedback=$("#formFeedback");
  // Add your WhatsApp business number in international format in the constant below.
  const WHATSAPP_NUMBER = "";
  if(WHATSAPP_NUMBER){
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`,"_blank");
    feedback.textContent="تم تجهيز طلبك. أكمل الإرسال من واتساب.";
  }else if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(summary).then(()=>{
      feedback.textContent="تم نسخ ملخص الأوردر. أضف رقم واتساب المتجر لتفعيل الإرسال المباشر.";
    }).catch(()=>{feedback.textContent=summary;});
  }else{
    feedback.textContent=summary;
  }
});
