<template>
    <div class="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
      <div class="flex flex-col items-center bg-white rounded-lg" style="width: 400px">
        <img src="/public/alert.svg" alt="Success" class="p-5 items-center block"/>
        <span class="block text-center text-2xl font-bold">Hapus Personel</span>
        <span class="block text-center p-5">Apakah Anda yakin ingin menghapus personel ini? Tindakan ini tidak dapat dibatalkan.</span>
        <div class="mb-5">
            <button class=" bg-[#D92D20] hover:bg-[#d92c20e3] transition-all duration-200 text-xl text-blue-50 rounded-lg p-2 pl-10 pr-10 mr-4">Hapus</button>
            <button class=" bg-white hover:bg-gray-200 transition-all duration-200 text-xl text-center text-gray-700 border rounded-lg p-2 pl-10 pr-10">Cancel</button>
        </div>
      </div>
    </div>
</template>
  