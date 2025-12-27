import{_ as O,u as N,r as _,c as f,o as q,b as l,d as r,e as t,s as h,F as g,h as y,t as n,n as k,m as x}from"./index-7b847d47.js";const I={class:"cart-view"},T={class:"cart-header"},V={class:"cart-content"},z={key:0,class:"empty-cart"},E={key:1},J={class:"cart-items-list"},M={class:"cart-item-image"},B={class:"cart-item-info"},D={class:"cart-item-name"},L={class:"cart-item-spec"},R={class:"cart-item-price"},X={class:"cart-item-quantity"},j=["onClick"],H={class:"quantity-value"},P=["onClick"],Q=["onClick"],A={class:"checkout-section"},G={class:"checkout-summary"},K={class:"summary-item"},U={class:"summary-item"},W={class:"summary-total"},Y=["disabled"],Z={key:0,class:"order-history-section"},tt={class:"section-header"},st={class:"order-count"},et={class:"order-list"},at={class:"order-header"},ot={class:"order-id"},nt={class:"order-details"},it={class:"order-date"},lt={class:"order-total"},rt={key:0,class:"view-all-orders"},ct={__name:"CartView",setup(dt){const v=N(),o=_([]),c=_([]);f(()=>o.value.reduce((a,s)=>a+s.quantity,0));const d=f(()=>o.value.reduce((a,s)=>a+s.price*s.quantity,0)),C=()=>{const a=localStorage.getItem("snackCart");a&&(o.value=JSON.parse(a))},b=()=>{const a=localStorage.getItem("snackOrders");a&&(c.value=JSON.parse(a))},u=()=>{localStorage.setItem("snackCart",JSON.stringify(o.value))},S=()=>{localStorage.setItem("snackOrders",JSON.stringify(c.value))},m=(a,s)=>{const e=o.value.find(i=>i.id===a);e&&(e.quantity+=s,e.quantity<=0&&(o.value=o.value.filter(i=>i.id!==a)),u())},$=a=>{confirm("确定要删除这个商品吗？")&&(o.value=o.value.filter(s=>s.id!==a),u())},F=()=>{o.value.length!==0&&confirm("确定要清空购物车吗？")&&(o.value=[],u(),alert("购物车已清空"))},w=()=>{if(o.value.length===0){p("购物车是空的","info");return}const a=d.value>=35?0:5,s=d.value+a,e=`订单金额：¥${d.value.toFixed(2)}
配送费：${a===0?"免费":`¥${a.toFixed(2)}`}
实付金额：¥${s.toFixed(2)}`;if(confirm(e+`

确认结算？`)){const i={id:Date.now(),date:new Date().toLocaleString("zh-CN"),items:[...o.value],total:s,status:"待发货"};c.value.unshift(i),S(),o.value=[],u(),p(`结算成功！订单号：${i.id}`,"success"),setTimeout(()=>{v.push("/")},1500)}},p=(a,s="info")=>{const e=document.createElement("div");e.className=`toast-message toast-${s}`,e.innerHTML=`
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
  `,document.body.appendChild(e),setTimeout(()=>{e.parentNode&&e.parentNode.removeChild(e)},3e3)};return q(()=>{C(),b();const a=document.createElement("style");a.textContent=`
    @keyframes slideInRight {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; transform: translateX(100%); }
    }
  `,document.head.appendChild(a)}),(a,s)=>(l(),r("div",I,[t("header",T,[t("button",{class:"back-btn",onClick:s[0]||(s[0]=e=>h(v).push("/"))},"←"),s[2]||(s[2]=t("h1",{class:"page-title"},"购物车",-1)),s[3]||(s[3]=t("div",{class:"header-spacer"},null,-1))]),t("main",V,[o.value.length===0?(l(),r("div",z,[s[4]||(s[4]=t("div",{class:"empty-icon"},"🛒",-1)),s[5]||(s[5]=t("div",{class:"empty-text"},"购物车是空的",-1)),t("button",{class:"go-shopping",onClick:s[1]||(s[1]=e=>h(v).push("/"))},"去购物")])):(l(),r("div",E,[t("div",J,[(l(!0),r(g,null,y(o.value,e=>(l(),r("div",{key:e.id,class:"cart-item"},[t("div",M,n(e.emoji),1),t("div",B,[t("div",D,n(e.name),1),t("div",L,n(e.spec),1),t("div",R,"¥"+n(e.price.toFixed(2)),1),t("div",X,[t("button",{class:"quantity-btn",onClick:i=>m(e.id,-1)},"-",8,j),t("span",H,n(e.quantity),1),t("button",{class:"quantity-btn",onClick:i=>m(e.id,1)},"+",8,P)]),t("button",{class:"remove-btn",onClick:i=>$(e.id)},"删除",8,Q)])]))),128))]),t("div",A,[t("div",G,[t("div",K,[s[6]||(s[6]=t("span",null,"商品金额：",-1)),t("span",null,"¥"+n(d.value.toFixed(2)),1)]),t("div",U,[s[7]||(s[7]=t("span",null,"配送费：",-1)),t("span",null,n(d.value>=35?"免费":"¥5.00"),1)]),s[9]||(s[9]=t("div",{class:"summary-divider"},null,-1)),t("div",W,[s[8]||(s[8]=t("span",null,"实付金额：",-1)),t("span",null,"¥"+n((d.value+(d.value>=35?0:5)).toFixed(2)),1)])]),t("button",{class:k(["checkout-btn",{disabled:o.value.length===0}]),onClick:w,disabled:o.value.length===0},n(o.value.length===0?"购物车为空":"去结算"),11,Y)]),t("div",{class:"clear-cart-section"},[t("button",{class:"clear-cart-btn",onClick:F},"清空购物车")])]))]),c.value.length>0?(l(),r("div",Z,[t("div",tt,[s[10]||(s[10]=t("h3",{class:"section-title"},"订单历史",-1)),t("span",st,n(c.value.length)+"个订单",1)]),t("div",et,[(l(!0),r(g,null,y(c.value.slice(0,3),e=>(l(),r("div",{key:e.id,class:"order-item"},[t("div",at,[t("span",ot,"订单号："+n(e.id),1),t("span",{class:k(["order-status",e.status])},n(e.status),3)]),t("div",nt,[t("span",it,n(e.date),1),t("span",lt,"¥"+n(e.total.toFixed(2)),1)])]))),128))]),c.value.length>3?(l(),r("div",rt,[...s[11]||(s[11]=[t("span",null,"查看更多订单",-1)])])):x("",!0)])):x("",!0)]))}},vt=O(ct,[["__scopeId","data-v-96a86f6b"]]);export{vt as default};
