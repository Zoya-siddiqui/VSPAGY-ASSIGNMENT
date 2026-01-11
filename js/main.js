$(document).ready(function () {


  $('#mobile').on('input', function () {
    this.value = this.value.replace(/\D/g, '').slice(0, 10);
  });

  $('#sendOtpBtn').click(function () {
    if ($('#mobile').val().length !== 10) {
      $('#mobileError').removeClass('d-none');
    } else {
      $('#mobileError').addClass('d-none');
      localStorage.setItem('mobile', $('#mobile').val());
      window.location.href = 'otp.html';
    }
  });


  $('.otp-input').on('input', function () {
    this.value = this.value.replace(/\D/g, '');
    $(this).next('.otp-input').focus();
  });

  $('#verifyBtn').click(function () {
    let otp = '';
    $('.otp-input').each(function () {
      otp += $(this).val();
    });

    if (otp.length !== 6) {
      $('#otpError').removeClass('d-none');
    } else {
      $('#otpError').addClass('d-none');
      window.location.href = 'dashboard.html';
    }
  });



  const advisors = [
    { name: "Rishi Kumar Yadav", referral: 55, completed: 13, status: "Pending" },
    { name: "Aarav Kumar", referral: 21, completed: 2, status: "Pending" },
    { name: "Priya Sharma", referral: 11, completed: 11, status: "Done" },
    { name: "Arjun Reddy", referral: 44, completed: 31, status: "Pending" },
    { name: "Vivaan Patel", referral: 71, completed: 0, status: "Pending" },
    { name: "Rohit Verma", referral: 8, completed: 8, status: "Pending" },
    { name: "Meera Desai", referral: 3, completed: 2, status: "Pending" },
    { name: "Neha Shubhrani Singh", referral: 55, completed: 37, status: "Pending" },
    { name: "Kunal Nair", referral: 17, completed: 17, status: "Done" }
  ];

  function renderAdvisors(list) {
    $('#advisorList').html('');
    list.forEach(a => {
      $('#advisorList').append(`
        <div class="col-md-3 mb-4">
          <div class="advisor-card" data-name="${a.name}">
            <div class="d-flex justify-content-between">
              <strong>${a.name}</strong>
              <span class="badge ${a.status === 'Done' ? 'bg-success' : 'bg-warning text-dark'}">
                ${a.status}
              </span>
            </div>
            <p class="mt-2 mb-1">Referral ${a.referral} | Completed ${a.completed}</p>
            <img src="assets/grow-icon.png" class="mt-2 w-0 ">
          </div>
        </div>
      `);
    });
  }

  renderAdvisors(advisors);

  $('#search').on('input', function () {
    const value = this.value.toLowerCase();
    const filtered = advisors.filter(a =>
      a.name.toLowerCase().includes(value)
    );
    renderAdvisors(filtered);
  });

  $(document).on('click', '.advisor-card', function () {
    localStorage.setItem('advisorName', $(this).data('name'));
    window.location.href = 'advisor.html';
  });

  $('#logout').click(function () {
    localStorage.clear();
    window.location.href = 'index.html';
  });

});


if ($('#advisorName').length) {
  $('#advisorName').text(localStorage.getItem('advisorName'));
}

$('#contactMobile').on('input', function () {
  this.value = this.value.replace(/\D/g, '').slice(0, 10);

  if (this.value.length === 10) {
    $('#contactError').addClass('d-none');
    $('#updateBtn').prop('disabled', false);
  } else {
    $('#contactError').removeClass('d-none');
    $('#updateBtn').prop('disabled', true);
  }
});

$('#updateBtn').click(function () {
  $('#thankYouModal').modal('show');
});
