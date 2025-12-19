$(document).ready(function(){
    // Set tanggal hari ini
    $('#tanggal').val(new Date().toISOString().split('T')[0]);
    
    // Tambah data
    $('#tambah').click(function(){
        const nama = $('#nama').val().trim();
        const produk = $('#produk').val();
        const jumlah = $('#jumlah').val();
        const tanggal = $('#tanggal').val();
        
        if(!nama || !jumlah){
            alert('Harap isi nama dan jumlah!');
            return;
        }
        
        const row = `<tr>
            <td><i class="fas fa-user"></i> ${nama}</td>
            <td><i class="fas fa-spa"></i> ${produk}</td>
            <td><i class="fas fa-hashtag"></i> ${jumlah}</td>
            <td><i class="fas fa-calendar"></i> ${tanggal}</td>
            <td>
                <button class="action-btn edit"><i class="fas fa-edit"></i> Edit</button>
                <button class="action-btn hapus"><i class="fas fa-trash"></i> Hapus</button>
            </td>
        </tr>`;
        
        $('tbody').prepend(row);
        $('#nama, #jumlah').val('');
        updateStats();
        
        // Animasi
        $(this).html('<i class="fas fa-check"></i> Berhasil!');
        setTimeout(() => $(this).html('<i class="fas fa-plus"></i> Tambah Data'), 1500);
    });
    
    // Hapus data
    $(document).on('click', '.hapus', function(){
        $(this).closest('tr').fadeOut(400, function(){ $(this).remove(); updateStats(); });
    });
    
    // Edit data
    $(document).on('click', '.edit', function(){
        const tr = $(this).closest('tr');
        $('#nama').val(tr.find('td:eq(0)').text().replace('👤 ', ''));
        $('#produk').val(tr.find('td:eq(1)').text().replace('🌸 ', ''));
        $('#jumlah').val(tr.find('td:eq(2)').text().replace('🔢 ', ''));
        $('#tanggal').val(tr.find('td:eq(3)').text().replace('📅 ', ''));
        tr.remove();
        updateStats();
        $('#tambah').html('<i class="fas fa-sync"></i> Update Data');
    });
    
    // Update stats
    function updateStats(){
        $('#total').text($('tbody tr').length);
        $('#total').fadeOut(200).fadeIn(200);
    }
    
    // Input focus effect
    $('.input-group input, .input-group select').focus(function(){
        $(this).closest('.input-group').css('border-color', '#ff6b8b');
    }).blur(function(){
        $(this).closest('.input-group').css('border-color', 'transparent');
    });
});