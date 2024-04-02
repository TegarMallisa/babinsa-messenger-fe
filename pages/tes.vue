<template>
    <div>
      <genealogy-tree :family="familyData"></genealogy-tree>
    </div>
  </template>
  
  <script>
  
  export default {
    data() {
    return {
      familyData: [
        {
          name: "John Doe",
          image: "/alert.svg",
          children: [
            {
              name: "Member 1",
              image: "/alert.svg",
              children: [
                {
                  name: "Member 1-1",
                  image: "/alert.svg"
                },
                {
                  name: "Member 1-2",
                  image: "/alert.svg"
                },
                // Add more children here if needed
              ]
            },
            {
              name: "Member 2",
              image: "/alert.svg",
              children: [
                {
                  name: "Member 2-1",
                  image: "/alert.svg"
                },
                {
                  name: "Member 2-2",
                  image: "/alert.svg",
                  
                },
                // Add more children here if needed
              ]
            },
            // Add more family members here if needed
          ]
        },
        // Add more family members here if needed
      ]
    };
  }
  };
  </script>
  
  <style>
  /* Add your global CSS styles here */
  </style>
  