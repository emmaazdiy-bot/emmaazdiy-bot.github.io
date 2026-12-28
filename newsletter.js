/* Emma AZ DIY — newsletter signup (temporary, until a backend is set up).
   Opens the visitor's email app with a pre-filled subscribe message.
   Done in JS on submit instead of a mailto form action, which browsers
   flag as mixed content on an HTTPS page. */
(function () {
  'use strict';
  var forms = document.querySelectorAll('form[data-newsletter]');
  Array.prototype.forEach.call(forms, function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var input = form.querySelector('input[name="email"]');
      var email = input ? input.value.trim() : '';
      var subject = encodeURIComponent('Subscribe to Emma AZ DIY');
      var body = encodeURIComponent(
        'Hi Emma, please subscribe me to Emma AZ DIY updates.' +
        (email ? '\nMy email: ' + email : '')
      );
      window.location.href =
        'mailto:hello@emmaazdiy.store?subject=' + subject + '&body=' + body;
    });
  });
})();
