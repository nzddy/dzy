import{_ as N,u as q,r as m,c as h,o as I,b as l,d as c,e as t,s as f,F as g,h as y,t as n,m as k,n as C}from"./index-71a7475a.js";const T={class:"cart-view"},V={class:"cart-header"},z={class:"cart-content"},E={key:0,class:"empty-cart"},J={key:1},M={class:"cart-items-list"},B={class:"cart-item-image"},D={class:"cart-item-info"},L={class:"cart-item-name"},R={class:"cart-item-spec"},X={class:"cart-item-price"},Q={class:"cart-item-quantity"},j=["onClick"],H={class:"quantity-value"},P=["onClick"],A=["onClick"],G={key:0,class:"order-history-section"},K={class:"section-header"},U={class:"order-count"},W={class:"order-list"},Y={class:"order-header"},Z={class:"order-id"},tt={class:"order-details"},st={class:"order-date"},et={class:"order-total"},at={key:0,class:"view-all-orders"},ot={class:"checkout-bar"},nt={class:"total-info"},it={class:"total-amount"},lt={class:"item-count"},ct=["disabled"],rt={__name:"CartView",setup(dt){const v=q(),o=m([]),r=m([]),x=h(()=>o.value.reduce((a,s)=>a+s.quantity,0)),d=h(()=>o.value.reduce((a,s)=>a+s.price*s.quantity,0)),b=()=>{const a=localStorage.getItem("snackCart");a&&(o.value=JSON.parse(a))},S=()=>{const a=localStorage.getItem("snackOrders");a&&(r.value=JSON.parse(a))},u=()=>{localStorage.setItem("snackCart",JSON.stringify(o.value))},$=()=>{localStorage.setItem("snackOrders",JSON.stringify(r.value))},_=(a,s)=>{const e=o.value.find(i=>i.id===a);e&&(e.quantity+=s,e.quantity<=0&&(o.value=o.value.filter(i=>i.id!==a)),u())},w=a=>{confirm("确定要删除这个商品吗？")&&(o.value=o.value.filter(s=>s.id!==a),u())},F=()=>{o.value.length!==0&&confirm("确定要清空购物车吗？")&&(o.value=[],u(),alert("购物车已清空"))},O=()=>{if(o.value.length===0){p("购物车是空的","info");return}const a=d.value>=35?0:5,s=d.value+a,e=`订单金额：¥${d.value.toFixed(2)}
配送费：${a===0?"免费":`¥${a.toFixed(2)}`}
实付金额：¥${s.toFixed(2)}`;if(confirm(e+`

确认结算？`)){const i={id:Date.now(),date:new Date().toLocaleString("zh-CN"),items:[...o.value],total:s,status:"待发货"};r.value.unshift(i),$(),o.value=[],u(),p(`结算成功！订单号：${i.id}`,"success"),setTimeout(()=>{v.push("/")},1500)}},p=(a,s="info")=>{const e=document.createElement("div");e.className=`toast-message toast-${s}`,e.innerHTML=`
    <span class="toast-icon">${s==="success"?"✅":s==="error"?"❌":"ℹ️"}</span>
    <span class="toast-text">${a}</span>
  `,e.style.cssText=`
    position: fixed;
    top: 80px;
    right: 20px;
    background: ${s==="success"?"#4caf50":s==="error"?"#f44336":"#2196f3"};
    color: white;
    padding: 12px 16px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 9999;
    animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
  `,document.body.appendChild(e),setTimeout(()=>{e.parentNode&&e.parentNode.removeChild(e)},3e3)};return I(()=>{b(),S();const a=document.createElement("style");a.textContent=`
    @keyframes slideInRight {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; transform: translateX(100%); }
    }
  `,document.head.appendChild(a)}),(a,s)=>(l(),c("div",T,[t("header",V,[t("button",{class:"back-btn",onClick:s[0]||(s[0]=e=>f(v).push("/"))},"←"),s[2]||(s[2]=t("h1",{class:"page-title"},"购物车",-1)),s[3]||(s[3]=t("div",{class:"header-spacer"},null,-1))]),t("main",z,[o.value.length===0?(l(),c("div",E,[s[4]||(s[4]=t("div",{class:"empty-icon"},"🛒",-1)),s[5]||(s[5]=t("div",{class:"empty-text"},"购物车是空的",-1)),t("button",{class:"go-shopping",onClick:s[1]||(s[1]=e=>f(v).push("/"))},"去购物")])):(l(),c("div",J,[t("div",M,[(l(!0),c(g,null,y(o.value,e=>(l(),c("div",{key:e.id,class:"cart-item"},[t("div",B,n(e.emoji),1),t("div",D,[t("div",L,n(e.name),1),t("div",R,n(e.spec),1),t("div",X,"¥"+n(e.price.toFixed(2)),1),t("div",Q,[t("button",{class:"quantity-btn",onClick:i=>_(e.id,-1)},"-",8,j),t("span",H,n(e.quantity),1),t("button",{class:"quantity-btn",onClick:i=>_(e.id,1)},"+",8,P)]),t("button",{class:"remove-btn",onClick:i=>w(e.id)},"删除",8,A)])]))),128))]),t("div",{class:"clear-cart-section"},[t("button",{class:"clear-cart-btn",onClick:F},"清空购物车")])]))]),r.value.length>0?(l(),c("div",G,[t("div",K,[s[6]||(s[6]=t("h3",{class:"section-title"},"订单历史",-1)),t("span",U,n(r.value.length)+"个订单",1)]),t("div",W,[(l(!0),c(g,null,y(r.value.slice(0,3),e=>(l(),c("div",{key:e.id,class:"order-item"},[t("div",Y,[t("span",Z,"订单号："+n(e.id),1),t("span",{class:C(["order-status",e.status])},n(e.status),3)]),t("div",tt,[t("span",st,n(e.date),1),t("span",et,"¥"+n(e.total.toFixed(2)),1)])]))),128))]),r.value.length>3?(l(),c("div",at,[...s[7]||(s[7]=[t("span",null,"查看更多订单",-1)])])):k("",!0)])):k("",!0),t("div",ot,[t("div",nt,[s[8]||(s[8]=t("span",{class:"total-label"},"合计：",-1)),t("span",it,"¥"+n(d.value.toFixed(2)),1),t("span",lt,"("+n(x.value)+"件)",1)]),t("button",{class:C(["checkout-btn",{disabled:o.value.length===0}]),onClick:O,disabled:o.value.length===0},n(o.value.length===0?"购物车为空":"去结算"),11,ct)])]))}},vt=N(rt,[["__scopeId","data-v-7644cd5d"]]);export{vt as default};
