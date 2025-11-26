import{j as e}from"./vendor-react-41328cf8.js";import{e as t}from"./vendor-framer-d415edb1.js";function f({title:i,value:o,change:a,changeType:r="neutral",icon:n,gradient:s="primary"}){const d={primary:"bg-gradient-to-br from-purple-500 to-pink-500",secondary:"bg-gradient-to-br from-blue-500 to-cyan-500",tertiary:"bg-gradient-to-br from-orange-500 to-red-500",success:"bg-gradient-to-br from-green-500 to-emerald-500"},l={positive:"text-green-600",negative:"text-red-600",neutral:"text-gray-600"};return e.jsx(t.div,{initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},transition:{duration:.3},whileHover:{y:-5,scale:1.02},children:e.jsxs(t.div,{whileHover:{scale:1.02},transition:{duration:.3,ease:"easeOut"},className:`
          relative overflow-hidden
          bg-white/10 dark:bg-black/10
          backdrop-blur-xl
          border border-white/20 dark:border-white/10
          shadow-2xl shadow-black/10 dark:shadow-black/30
          rounded-2xl
          transition-all duration-500 ease-out
          before:absolute before:inset-0
          before:bg-gradient-to-br before:from-white/5 before:via-transparent before:to-white/5
          before:opacity-0 hover:before:opacity-100
          before:transition-opacity before:duration-500
          after:absolute after:inset-0
          after:bg-gradient-to-tr after:from-transparent after:via-white/10 after:to-transparent
          after:opacity-0 hover:after:opacity-100
          after:transition-opacity after:duration-700
        `,children:[e.jsx("div",{className:"relative z-10 p-6",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex-1",children:[e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400 mb-1",children:i}),e.jsx("p",{className:"text-2xl font-bold text-gray-900 dark:text-white mb-2",children:o}),a&&e.jsxs("p",{className:`text-sm font-medium ${l[r]}`,children:[r==="positive"?"+":r==="negative"?"-":"",a]})]}),e.jsx(t.div,{whileHover:{rotate:180},transition:{duration:.6},className:`p-3 rounded-xl ${d[s]} shadow-lg backdrop-blur-sm`,children:e.jsx(n,{className:"w-6 h-6 text-white drop-shadow-sm"})})]})}),e.jsx(t.div,{className:"absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent",initial:{x:"-100%"},whileHover:{x:"100%"},transition:{duration:.8,ease:"easeInOut"}})]})})}export{f as S};
