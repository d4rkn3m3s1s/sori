import{r as M,j as o}from"./vendor-react-41328cf8.js";import{S as E,c as z,W as R,I as S,d as W,M as P,B as G,e as N,f as C,g as I,P as L,h as _,D as B,A as H,i as F}from"./vendor-three-4c733c80.js";function D(){const n=M.useRef(null);return M.useEffect(()=>{const e=n.current;if(!e)return;const a=new E,i=new z(60,e.clientWidth/e.clientHeight,.1,1e3);i.position.z=6;const t=new R({antialias:!0,alpha:!0});t.setSize(e.clientWidth,e.clientHeight),t.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.appendChild(t.domElement);const m=new S(2.5,3),g=new W({color:9133302,wireframe:!0,emissive:6514417,emissiveIntensity:.6}),d=new P(m,g);a.add(d);const l=new G,b=1e3,u=new Float32Array(b*3);for(let r=0;r<b*3;r++)u[r]=(Math.random()-.5)*20;l.setAttribute("position",new N(u,3));const x=new C({color:16777215,size:.03}),f=new I(l,x);a.add(f);const s=new L(15,15,64,64),h=new _({color:1920728,transparent:!0,opacity:.12,side:B}),p=new P(s,h);p.rotation.x=Math.PI/2,p.position.y=-2,a.add(p);const A=new H(16777215,1.3),y=new F(9647082,2,50);y.position.set(2,4,4),a.add(A,y);let w;const k=()=>{w=requestAnimationFrame(k),d.rotation.x+=.002,d.rotation.y+=.003,f.rotation.y+=5e-4;const r=s.attributes.position.array,j=performance.now()*3e-4;for(let c=0;c<r.length;c+=3)r[c+2]=Math.sin((c/3+j)*.5)*.4;s.attributes.position.needsUpdate=!0,t.render(a,i)};k();const v=()=>{e&&(i.aspect=e.clientWidth/e.clientHeight,i.updateProjectionMatrix(),t.setSize(e.clientWidth,e.clientHeight))};return window.addEventListener("resize",v),()=>{cancelAnimationFrame(w),window.removeEventListener("resize",v),t.dispose(),m.dispose(),g.dispose(),l.dispose(),x.dispose(),s.dispose(),h.dispose(),e&&t.domElement.parentNode===e&&e.removeChild(t.domElement)}},[]),o.jsx("div",{ref:n,className:"absolute inset-0 pointer-events-none",children:o.jsx("div",{className:"absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.15),_transparent_60%)] pointer-events-none"})})}function U({children:n,className:e=""}){return o.jsxs("div",{className:`flex h-screen bg-[#03040c] text-white relative overflow-hidden ${e}`,children:[o.jsx(D,{}),o.jsx("style",{children:`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .neo-card {
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(24px);
          box-shadow: 0 25px 80px rgba(139, 92, 246, 0.3);
        }
        .neo-card:hover {
          box-shadow: 0 25px 80px rgba(139, 92, 246, 0.5);
          transform: translateY(-2px);
        }
        .neo-text-gradient {
          background: linear-gradient(to right, #ffffff, #a78bfa, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .neo-card .text-gray-900,
        .neo-card .text-gray-700,
        .neo-card .text-gray-600,
        .neo-card .text-gray-400 {
          color: rgba(255, 255, 255, 0.9) !important;
        }
        .neo-card .text-gray-600 {
          color: rgba(255, 255, 255, 0.7) !important;
        }
        .neo-card .text-gray-400 {
          color: rgba(255, 255, 255, 0.6) !important;
        }
        .neo-card .dark\\:text-white {
          color: rgba(255, 255, 255, 0.9) !important;
        }
        .neo-card .dark\\:text-gray-300 {
          color: rgba(255, 255, 255, 0.8) !important;
        }
        .neo-card .dark\\:text-gray-400 {
          color: rgba(255, 255, 255, 0.7) !important;
        }
        .neo-card .bg-gray-50,
        .neo-card .bg-gray-100,
        .neo-card .dark\\:bg-gray-800,
        .neo-card .dark\\:bg-gray-900 {
          background: rgba(0, 0, 0, 0.2) !important;
        }
        .neo-card .border-gray-200,
        .neo-card .border-gray-300,
        .neo-card .dark\\:border-gray-700,
        .neo-card .dark\\:border-gray-800 {
          border-color: rgba(255, 255, 255, 0.1) !important;
        }
      `}),n]})}export{D as A,U as N};
