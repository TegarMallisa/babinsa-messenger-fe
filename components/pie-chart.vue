<template>
    <div id="chartdiv" class="w-full h-96"></div>
  </template>
  
  <script>
  import * as am5 from '@amcharts/amcharts5';
  import * as am5percent from '@amcharts/amcharts5/percent';
  import am5themes_Animated from '@amcharts/amcharts5/themes/Animated';
  
  export default {
    props: {
      chartData: {
        type: Array,
        required: true
      }
    },
    mounted() {
    am5.ready(() => {
        console.log("AmCharts ready!");
        const root = am5.Root.new("chartdiv");
        root.setThemes([am5themes_Animated.new(root)]);

        const chart = root.container.children.push(am5percent.PieChart.new(root, {
        radius: am5.percent(90),
        innerRadius: am5.percent(50),
        layout: root.horizontalLayout
        }));

        const series = chart.series.push(am5percent.PieSeries.new(root, {
        name: "Series",
        valueField: "amount",
        categoryField: "pohon"
        }));

        console.log("Chart Data:", this.chartData); // Check if chartData is properly received

        series.data.setAll(this.chartData);

        series.labels.template.set("visible", false);
        series.ticks.template.set("visible", false);

        series.slices.template.set("strokeOpacity", 0);
        series.slices.template.set("fillGradient", am5.RadialGradient.new(root, {
        stops: [{
            brighten: -0.8
        }, {
            brighten: -0.8
        }, {
            brighten: -0.5
        }, {
            brighten: 0
        }, {
            brighten: -0.5
        }]
        }));

        const legend = chart.children.push(am5.Legend.new(root, {
        centerY: am5.percent(50),
        y: am5.percent(50),
        layout: root.verticalLayout
        }));
        legend.valueLabels.template.setAll({ textAlign: "right" });
        legend.labels.template.setAll({ 
        maxWidth: 140,
        width: 140,
        oversizedBehavior: "wrap"
        });

        legend.data.setAll(series.dataItems);

        series.appear(1000, 100);
    });
    }

  }
  </script>
  
  <style>
  #chartdiv {
    width: 100%;
    height: 500px;
  }
  </style>
  