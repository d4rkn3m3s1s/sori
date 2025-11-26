import{j as e}from"./vendor-react-41328cf8.js";import{e as t}from"./vendor-framer-d415edb1.js";function d({children:r,className:a="",gradient:o="primary",hover:i=!0}){return e.jsx(t.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.5},whileHover:i?{y:-5,scale:1.02}:{},className:a,children:e.jsxs(t.div,{whileHover:{scale:1.02},transition:{duration:.3,ease:"easeOut"},className:`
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
        `,children:[e.jsx("div",{className:"relative z-10 p-6",children:r}),e.jsx(t.div,{className:"absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent",initial:{x:"-100%"},whileHover:{x:"100%"},transition:{duration:1,ease:"easeInOut"}})]})})}export{d as G};
