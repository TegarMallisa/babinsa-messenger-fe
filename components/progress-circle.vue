<template>
    <div class="skill" ref="skill">
      <div class="outer">
        <div class="inner">
          <div ref="number"></div>
        </div>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" version="1.1" width="280px" height="280px">
        <defs>
          <linearGradient id="GradientColor">
            <stop offset="0%" stop-color="#e91e63" />
            <stop offset="100%" stop-color="#673ab7" />
          </linearGradient>
        </defs>
        <circle ref="circle" cx="80" cy="80" r="70" stroke-linecap="round" />
      </svg>
    </div>
</template>
  
  <script>
  export default {
    mounted() {
      let number = this.$refs.number;
      let circle = this.$refs.circle;
      let counter = 0;
      let interval = setInterval(() => {
        if (counter === 40) {
          clearInterval(interval);
        } else {
          counter += 1;
          number.innerHTML = counter + "%";
          circle.style.strokeDashoffset = 472 - (472 * counter) / 100;
        }
      }, 30);
    },
  };
  </script>
  
  <style scoped>
  .skill {
    width: 160px;
    height: 160px;
    position: relative;

  }
  
  .outer {
    height: 280px;
    width: 280px;
    border-radius: 50%;
    border: 1px solid white;
    padding: 20px;
    box-shadow: 6px 6px 10px -1px rgba(235, 106, 106, 0.15) -6px -6px 10px -1px rgba(255, 255, 255, 0.7);
  }
  
  .inner {
    height: 120px;
    width: 120px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: inset 4px 4px 6px -1px rgba(0, 0, 0, 0.2), inset -4px -4px 6px -1px rgba(255, 255, 255, 0.7),
      -0.5px 0.5px 0px rgba(0, 0, 0, 0.15), 0.5px 0.5px 0px rgba(0, 0, 0, 0.15), 0px 12px 10px -10px rgba(255, 0, 0, 0.05);
  }
  
  #number {
    font-weight: 600;
    color: #ff0000;
  }
  
  circle {
    fill: none;
    stroke: #087443;
    stroke-width: 20px;
    stroke-dasharray: 472;
    stroke-dashoffset: 472;
    animation: anim 2s linear forwards;
  }
  
  svg {
    position: absolute;
    top: 0;
    left: 0;
  }
  
  @keyframes anim {
    100% {
      stroke-dashoffset: 283;
    }
  }
  </style>
  