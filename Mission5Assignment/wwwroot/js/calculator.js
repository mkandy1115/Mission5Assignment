$(document).ready(function () {

    $('#calculateBtn').click(function () {
        let hours = parseFloat($('#hours').val());
        let rate = parseFloat($('#rate').val());
        let errorMsg = $('#errorMsg');

        // Clear previous error message
        errorMsg.text('');

        // Validate rate
        if (isNaN(hours) || hours <= 0) {
            errorMsg.text('Please enter a positive number of hours.');
            $('#total').val('');
            return;
        }

        // Validate hours
        let total = hours * rate;
        $('#total').val(`$${total.toFixed(2)}`);
    });

});
