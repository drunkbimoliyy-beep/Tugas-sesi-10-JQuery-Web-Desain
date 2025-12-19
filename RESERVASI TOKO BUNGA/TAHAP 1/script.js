$(document).ready(function(){
    // Setup date
    $('#date').val(new Date().toISOString().split('T')[0]);
    
    // Populate flower options
    const flowers = ['Rose Bouquet','Tulip Fresh','Daisy Box','Orchid Elegance'];
    flowers.forEach(flower => $('#flower').append(`<option>${flower}</option>`));
    
    // Flower card click
    $('.card').click(function(){
        const selected = $(this).data('flower');
        $('#flower').val(selected);
        $(this).css('border-color','#ff6b8b');
        setTimeout(() => $(this).css('border-color','transparent'), 1000);
    });
    
    // Form focus effects
    $('input, select').focus(function(){
        $(this).css('border-color','#ff6b8b');
    }).blur(function(){
        if($(this).val() === '') $(this).css('border-color','#eee');
    });
    
    // Reservasi button
    $('#btnReservasi').click(function(){
        const name = $('#nama').val().trim();
        const flower = $('#flower').val();
        
        if(!name || !flower){
            showNotif('Harap isi nama dan pilih bunga','#ff6b8b');
            return;
        }
        
        $(this).html('<i class="fas fa-spinner fa-spin"></i> Memproses...');
        
        setTimeout(() => {
            showNotif(`Terima kasih ${name}! Reservasi ${flower} berhasil.`);
            $(this).html('<i class="fas fa-check"></i> Reservasi');
            
            // Reset form
            $('#nama, #phone').val('');
            $('#flower').val('');
            
            // Animation
            $(this).css('background','linear-gradient(135deg,#4CAF50,#45a049)');
            setTimeout(() => $(this).css('background','linear-gradient(135deg,#ff6b8b,#ff9a76)'), 1000);
        }, 1500);
    });
    
    // Show notification
    function showNotif(message, color = '#4CAF50'){
        $('#notifText').text(message);
        $('#notification').css('border-left-color', color).addClass('show');
        setTimeout(() => $('#notification').removeClass('show'), 3000);
    }
    
    // Close notification
    $('.close').click(() => $('#notification').removeClass('show'));
    
    // Hover effects
    $('.card').hover(
        function(){ $(this).find('h3').css('color','#ff6b8b'); },
        function(){ $(this).find('h3').css('color','#333'); }
    );
});