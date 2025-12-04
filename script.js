<<<<<<< HEAD
document.addEventListener('DOMContentLoaded', function () {
    const payButton = document.getElementById('payButton');

    payButton.addEventListener('click', payWithPaystack);

    function payWithPaystack() {
        const ref = 'TICKET_' + Date.now();

        const handler = PaystackPop.setup({
            key: 'pk_live_4279d06f72d52763a9a2b93c18f267ac57a3f5ed',
            email: 'melvinegala380@gmail.com',
            amount: 250 * 100, // KES 250
            currency: 'KES',
            ref: ref,
            label: "Math Contest Ticket",
            callback: function (response) {
                alert("Payment successful! Ref: " + response.reference);
            },
            onClose: function () {
                alert("Payment was cancelled. Try again.");
            }
        });

        handler.openIframe();
    }
=======
document.addEventListener('DOMContentLoaded', function () {
    const payButton = document.getElementById('payButton');

    payButton.addEventListener('click', payWithPaystack);

    function payWithPaystack() {
        const ref = 'TICKET_' + Date.now();

        const handler = PaystackPop.setup({
            key: 'pk_live_4279d06f72d52763a9a2b93c18f267ac57a3f5ed',
            email: 'melvinegala380@gmail.com',
            amount: 250 * 100, // KES 250
            currency: 'KES',
            ref: ref,
            label: "Math Contest Ticket",
            callback: function (response) {
                alert("Payment successful! Ref: " + response.reference);
            },
            onClose: function () {
                alert("Payment was cancelled. Try again.");
            }
        });

        handler.openIframe();
    }
>>>>>>> 9f26930985e0662b1a42e168d3b130ba7c3869f3
});