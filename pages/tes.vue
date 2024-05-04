<template>
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold">Manajemen Babinsa</h1>
  
      <div class="mt-4">
        <div class="flex items-center">
          <label for="periode" class="mr-2">Periode Laporan:</label>
          <select id="periode" class="form-select">
            <option value="semua">Semua</option>
            <option value="bulan_ini">Bulan Ini</option>
            <option value="tahun_ini">Tahun Ini</option>
          </select>
        </div>
  
        <div class="flex items-center mt-2">
          <label for="daerahMiliter" class="mr-2">Daerah Militer:</label>
          <select id="daerahMiliter" class="form-select">
            <option value="semua">Semua</option>
            <option value="korem_1">KOREM 1</option>
            <option value="korem_2">KOREM 2</option>
          </select>
        </div>
  
        <div class="flex items-center mt-2">
          <label for="jabatan" class="mr-2">Jabatan:</label>
          <select id="jabatan" class="form-select">
            <option value="semua">Semua</option>
            <option value="babinsa">Babinsa</option>
            <option value="atasan">Atasan</option>
          </select>
        </div>
  
        <button class="btn btn-primary mt-4">Tampilkan</button>
      </div>
  
      <div class="mt-4">
        <table class="table table-striped">
          <thead>
            <tr>
              <th>No</th>
              <th>Akun Personel</th>
              <th>Jabatan</th>
              <th>Daerah Militer</th>
              <th>Atasan</th>
              <th>Tanggal Dibuat</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            </tbody>
        </table>
      </div>
    </div>
  </template>
  
  <script>
  // Script untuk menangani filter dan menampilkan data babinsa
  </script>
  
  <style scoped>
  /* Tailwind CSS styles */
  </style>
  