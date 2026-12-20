document.getElementById('toggle-form').addEventListener('click', function (e) {
  e.preventDefault();
  const isLogin = document.getElementById('form-title').textContent === 'Login';
  document.getElementById('form-title').textContent = isLogin ? 'Register' : 'Login';
  document.getElementById('confirm-password').style.display = isLogin ? 'block' : 'none';
  document.querySelector('.submit-btn').textContent = isLogin ? 'Register' : 'Login';
  document.querySelector('.toggle-text').childNodes[0].textContent = isLogin ? 'Already have an account? ' : "Don't have an account? ";
  document.getElementById('toggle-form').textContent = isLogin ? 'Login' : 'Register';
});

document.getElementById('auth-form').addEventListener('submit', function (e) {
  e.preventDefault();
  alert('Form submission not implemented');
});
<div class="pe_signin_button" data-client-id="15577867074003123388"><script src="https://www.phone.email/sign_in_button_v1.js" async></script></div>


function phoneEmailListener(userObj){
    var user_json_url = userObj.user_json_url;

    // Delete following code once you complete integration step 2.
    alert('Phone Verification Successfull !! Please implement integration step 2. Read following user_json_url from backend to get verified phone number - '+user_json_url+'. Please delete this alert code from phoneEmailListener function once you implement integration step 2.');

    // Send user_json_url to your backend to retrieve user info (i.e. country code and phone number) from this URL.
    // Code for login_success.php has been explained in step 2.
    location.href='login_success.php?user_json_url='+user_json_url+'';
}