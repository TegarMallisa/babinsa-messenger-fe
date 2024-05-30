<template>
    <div>
        <div class="flex flex-col genealogy-scroll items-center ">
            <div class="genealogy-tree overflow-auto">
                <ul>
                    <li v-for="(member, index) in family" :key="index">
                        <a  @click="toggleMember(member)">
                            <div class="lg:flex bg-card lg:justify-center rounded-lg border p-2 h-fit w-fit">
                                <div class="sm:flex sm:justify-center">
                                    <img v-if="member.gambar!=''&&member.gambar!=null&&member.gambar!='-'" :src="member.gambar" alt="Member" class=" h-[40px] w-[40px] rounded-full">
                                    <img v-else src="/public/account.svg" alt="Member" class="h-[40px] w-[40px] rounded-full">
                                </div>
                                <div class="flex flex-col items-start pl-2">
                                    <span class="text-[14] font-bold">{{ member.wilayah }}</span>
                                    <span class="text-[14]">{{ member.nama }}</span>
                                </div>

                            </div>

                        </a>
                        <ul class="flex flex-col items-center" v-if="member.open && member.children && member.children.length" ref="childUl">
                            <Pohon :family="member.children"></Pohon>
                        </ul>
                    </li>
                </ul>
            </div>
        </div>
    </div>

</template>

<script>
export default {
  props: {
    family: {
      type: Array,
      required: true
    }
  },
  created() {
    // Set default 'open' status for each member in the family array
    this.setDefaultOpenStatus(this.family);
    // Adjust height of connection line
    this.adjustConnectionLineHeight();
  },
  methods: {
    toggleMember(member) {
      member.open = !member.open; // Toggle the open status of the current member
      // Adjust height of connection line when toggling
      this.$nextTick(() => {
        this.adjustConnectionLineHeight();
      });
    },
    setDefaultOpenStatus(family) {
      family.forEach(member => {
        member.open = true; // Set 'open' status to true for each member
        if (member.children && member.children.length > 0) {
          this.setDefaultOpenStatus(member.children); // Recursively set 'open' status for children
        }
      });
    },
    adjustConnectionLineHeight() {
      this.$nextTick(() => {
        this.$refs.childUl.forEach((ul) => {
          const numChildren = ul.children.length;
          const connectionLine = ul.previousElementSibling.querySelector('ul::before');
          if (connectionLine) {
            connectionLine.style.height = `${40 * numChildren}px`; // Adjust height based on number of children
          }
        });
      });
    }
  }
};
</script>

<style>
.genealogy-tree ul {
    padding-top: 20px;
    position: relative;
    padding-left: 0px;
    display: flex;
}

.genealogy-tree li {
    text-align: center;
    list-style-type: none;
    position: relative;
    padding: 20px 5px 0 5px;
}

.genealogy-tree li::before,
.genealogy-tree li::after {
    content: '';
    position: absolute;
    top: 0;
    right: 50%;
    border-top: 2px solid #ccc;
    width: 50%;
    height: 18px;
}

.genealogy-tree li::after {
    right: auto;
    left: 50%;
    border-left: 2px solid #ccc;
}

.genealogy-tree li:only-child::after,
.genealogy-tree li:only-child::before {
    display: none;
}

.genealogy-tree li:only-child {
    /* ubah */
    padding-top: 0 ;
}

.genealogy-tree li:first-child::before,
.genealogy-tree li:last-child::after {
    border: 0 none;
}

.genealogy-tree li:last-child::before {
    border-right: 2px solid #ccc;
    border-radius: 0 5px 0 0;
}

.genealogy-tree li:first-child::after {
    border-radius: 5px 0 0 0;
}

.genealogy-tree ul ul::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    border-left: 2px solid #ccc;
    width: 0;
    height: 20px;
}

.genealogy-tree li a {
    text-decoration: none;
    color: #666;
    font-family: arial, verdana, tahoma;
    font-size: 11px;
    display: inline-block;
    border-radius: 5px;
}

.genealogy-tree li a:hover+ul li::after,
.genealogy-tree li a:hover+ul li::before,
.genealogy-tree li a:hover+ul::before,
.genealogy-tree li a:hover+ul ul::before {
    border-color: #fbba00;
}

/* Member Card Design */
.member-view-box {
    padding: 0px 20px;
    text-align: center;
    border-radius: 4px;
    position: relative;
}

.member-image {
    width: 60px;
    position: relative;
}

.member-image img {
    width: 60px;
    height: 60px;
    border-radius: 6px;
    background-color: #000;
    z-index: 1;
}
</style>