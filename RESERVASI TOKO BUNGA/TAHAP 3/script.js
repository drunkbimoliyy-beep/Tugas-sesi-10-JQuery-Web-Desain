$(document).ready(function(){
    // Set tanggal default
    $('#tanggal').val(new Date().toISOString().split('T')[0]);
    
    // Toggle form dengan animasi
    $('#btnForm').click(function(){
        $('.form-card').slideDown(500);
        $(this).html('<i class="fas fa-times"></i> Tutup Form');
        $(this).toggleClass('active');
        if(!$(this).hasClass('active')){
            $('.form-card').slideUp(500);
            $(this).html('<i class="fas fa-plus-circle"></i> Tambah Reservasi');
        }
    });
    
    // Simpan data
    $('#simpan').click(function(){
        const nama = $('#nama').val().trim();
        const jumlah = $('#jumlah').val();
        
        if(!nama || !jumlah){
            $('.notification').css('background','linear-gradient(135deg,#e63946,#ff4d6d)')
                .find('span').text('Harap isi semua field!').end()
                .find('i').attr('class','fas fa-exclamation-triangle').end()
                .fadeIn().delay(2000).fadeOut();
            return;
        }
        
        // Animasi tombol
        $(this).html('<i class="fas fa-spinner fa-spin"></i> Menyimpan...');
        
        setTimeout(() => {
            const row = `<tr>
                <td><i class="fas fa-user"></i> ${nama}</td>
                <td><i class="fas fa-spa"></i> ${$('#produk').val()}</td>
                <td><i class="fas fa-hashtag"></i> ${jumlah}</td>
                <td><i class="fas fa-calendar"></i> ${$('#tanggal').val()}</td>
                <td>
                    <button class="action-btn edit"><i class="fas fa-edit"></i></button>
                    <button class="action-btn hapus"><i class="fas fa-trash"></i></button>
                </td>
            </tr>`;
            
            $('tbody').prepend(row);
            $('.form-card')[0].reset();
            $(this).html('<i class="fas fa-check"></i> Berhasil!');
            
            // Notifikasi
            $('.notification').css('background','linear-gradient(135deg,#38b000,#52b788)')
                .find('span').text('Reservasi berhasil disimpan! 💐').end()
                .find('i').attr('class','fas fa-check-circle').end()
                .fadeIn().delay(1500).fadeOut();
            
            // Reset tombol
            setTimeout(() => $(this).html('<i class="fas fa-save"></i> Simpan Reservasi'), 1000);
            
            // Highlight row baru
            $('tbody tr:first').addClass('highlight').delay(1000).queue(function(){
                $(this).removeClass('highlight').dequeue();
            });
        }, 800);
    });
    
    // Edit row
    $(document).on('click', '.edit', function(){
        const tr = $(this).closest('tr');
        $('tr').removeClass('highlight');
        tr.addClass('highlight').effect('pulsate', {times: 2}, 500);
        
        // Auto scroll to form
        $('.form-card').slideDown();
        $('html, body').animate({scrollTop: $('.form-card').offset().top - 100}, 500);
    });
    
    // Hapus row dengan animasi
    $(document).on('click', '.hapus', function(){
        const tr = $(this).closest('tr');
        tr.fadeOut(400, function(){
            $(this).remove();
            $('.notification').css('background','linear-gradient(135deg,#e63946,#ff4d6d)')
                .find('span').text('Data berhasil dihapus').end()
                .find('i').attr('class','fas fa-trash').end()
                .fadeIn().delay(1500).fadeOut();
        });
    });
    
    // Input focus effect
    $('.input-group input, .input-group select').focus(function(){
        $(this).closest('.input-group').css({
            'border-color': '#ff4d6d',
            'box-shadow': '0 0 0 4px rgba(255,77,109,0.1)'
        });
    }).blur(function(){
        $(this).closest('.input-group').css({
            'border-color': '#e9ecef',
            'box-shadow': 'none'
        });
    });
});