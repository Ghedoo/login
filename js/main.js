function toggleMenu(){const modal=document.getElementById("menuModal");modal.style.display=modal.style.display==="flex"?"none":"flex";modal.style.justifyContent="center";modal.style.alignItems="center"}
function closeOutside(event){const modal=document.getElementById("menuModal");if(event.target===modal)modal.style.display="none"}
function selectMenu(form){toggleMenu();showForm(form)}
function hashPassword(password){const utf8=new TextEncoder().encode(password);let binary="";utf8.forEach(b=>binary+=String.fromCharCode(b));return btoa(binary)}
function validateEmail(input){const regex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;return regex.test(input)}
function validateName(input){return input.length>=3}
function validatePasswordStrength(password){let strength=0;if(password.length>=6)strength++;if(/[A-Z]/.test(password))strength++;if(/\d/.test(password))strength++;if(/[@$!%*?&]/.test(password))strength++;return strength}
function showIcon(input,isValid){const icon=input.parentNode.querySelector(".icon");icon.textContent=isValid?"✔":"✖";icon.className="icon "+(isValid?"success":"error");icon.style.display="block"}
function showForm(form){const container=document.getElementById("form-container");container.style.opacity="0";setTimeout(()=>{if(form==="register"){container.innerHTML=`
        <h2 class="loading">Register</h2>
        <div class="input-group">
          <input type="text" id="reg-name" placeholder="User Name">
          <span class="icon"></span>
        </div>
        <small id="nameHint" class="hint">Name must be at least 3 characters long</small>

        <div class="input-group">
          <input type="email" id="reg-email" placeholder="Email">
          <span class="icon"></span>
        </div>
        <small id="emailHint" class="hint">Enter a valid email</small>

        <div class="input-group">
          <input type="password" id="reg-pass" placeholder="Password" oninput="validateRegisterPassword()">
          <span class="icon"></span>
        </div>
        <small id="regPasswordHint" class="hint">Password must contain at least one uppercase letter, one number, and one special character</small>
        <div class="password-strength"><div id="regStrengthBar"></div></div>

        <button onclick="register()">Register</button>
        <p class="fw-bold text-secondary">Already have an account? <span class="loading" style="color:#00ffae;cursor:pointer;" onclick="showForm('login')">Login</span></p>
      `;const nameInput=document.getElementById("reg-name");const emailInput=document.getElementById("reg-email");nameInput.addEventListener("input",()=>showIcon(nameInput,validateName(nameInput.value)));emailInput.addEventListener("input",()=>showIcon(emailInput,validateEmail(emailInput.value)))}else if(form==="login"){container.innerHTML=`
        <h2 class="loading">Login</h2>
        <div class="input-group">
          <input type="email" id="login-email" placeholder="e-mail">
          <span class="icon"></span>
        </div>
        <small class="hint">Enter your registered email</small>

        <div class="input-group">
          <input type="password" id="login-pass" placeholder="Password">
          <span class="icon"></span>
        </div>
        <small class="hint">Enter your password</small>

        <button onclick="login()">Login</button>
         <span class="loading" style="color:#00ffae;cursor:pointer;" onclick="showForm('register')">? Create an account</span>
        <p><span  class="loading" style="color:#00ffae;cursor:pointer;" onclick="showForm('change')"> ? Change Password</span></p>
      `;const emailInput=document.getElementById("login-email");emailInput.addEventListener("input",()=>showIcon(emailInput,validateEmail(emailInput.value)))}else if(form==="change"){container.innerHTML=`
        <h2 class="loading">Change Password</h2>
        <div class="input-group">
          <input type="email" id="change-email" placeholder="Your Email">
          <span class="icon"></span>
        </div>
        <small class="hint">Enter your registered email</small>

        <div class="input-group"><input type="password" id="old-pass" placeholder="Old Password"></div>
        <small class="hint">Enter your old password</small>

        <div class="input-group">
          <input type="password" id="new-pass" placeholder="New Password" oninput="validateNewPassword()">
        </div>
        <small id="newPasswordHint" class="hint">New Password must contain at least one uppercase letter, one number, and one special character</small>
        <div class="password-strength"><div id="strengthBar"></div></div>

        <div class="input-group"><input type="password" id="confirm-pass" placeholder="Confirm Password"></div>
        <button onclick="changePassword()">Change</button>
        <p><span  class="loading" style="color:#00ffae;cursor:pointer;" onclick="showForm('login')">Back to Login</span></p>
      `;const emailInput=document.getElementById("change-email");emailInput.addEventListener("input",()=>showIcon(emailInput,validateEmail(emailInput.value)))}
container.style.opacity="1"},300)}
function updatePasswordStrength(password,hint,bar){const strength=validatePasswordStrength(password);let width=(strength/4)*100;const colors=["#ff4d4d","#ff9933","#ffcc00","#99cc00","#00ffae"];bar.style.width=width+"%";bar.style.background=colors[strength];if(strength<2){hint.textContent="❌ Weak password (capital letter + number + symbol)";hint.className="hint error"}else{hint.textContent="✔️ Strong password";hint.className="hint success"}}
function validateRegisterPassword(){const password=document.getElementById("reg-pass").value;const hint=document.getElementById("regPasswordHint");const bar=document.getElementById("regStrengthBar");updatePasswordStrength(password,hint,bar)}
function validateNewPassword(){const password=document.getElementById("new-pass").value;const hint=document.getElementById("newPasswordHint");const bar=document.getElementById("strengthBar");updatePasswordStrength(password,hint,bar)}
function showMessage(msg,type="error"){const container=document.getElementById("form-container");const oldMsg=container.querySelector(".message");if(oldMsg)oldMsg.remove();const div=document.createElement("div");div.className="message "+type;div.textContent=msg;container.appendChild(div)}
function register(){const name=document.getElementById("reg-name").value.trim();const email=document.getElementById("reg-email").value.trim();const pass=document.getElementById("reg-pass").value;const users=JSON.parse(localStorage.getItem("users")||"[]");if(!validateName(name))return showMessage("❌ Name must be at least 3 characters long");if(!validateEmail(email))return showMessage("❌ Invalid email");if(users.find(u=>u.email===email))return showMessage("❌ Email is already taken");if(validatePasswordStrength(pass)<2)return showMessage("❌ Password is too weak");users.push({name,email,pass:hashPassword(pass)});localStorage.setItem("users",JSON.stringify(users));showWelcome(name)}
function login(){const email=document.getElementById("login-email").value.trim();const pass=document.getElementById("login-pass").value;const users=JSON.parse(localStorage.getItem("users")||"[]");const user=users.find(u=>u.email===email&&u.pass===hashPassword(pass));if(!validateEmail(email))return showMessage("❌ Invalid email");if(!user)return showMessage("❌ Invalid login credentials");showWelcome(user.name)}
function changePassword(){const email=document.getElementById("change-email").value.trim();const oldPass=document.getElementById("old-pass").value;const newPass=document.getElementById("new-pass").value;const confirmPass=document.getElementById("confirm-pass").value;const users=JSON.parse(localStorage.getItem("users")||"[]");if(!validateEmail(email))return showMessage("❌ Invalid email");let user=users.find(u=>u.email===email&&u.pass===hashPassword(oldPass));if(!user)return showMessage("❌ The old email or password is incorrect");if(newPass!==confirmPass)return showMessage("❌ Passwords do not match");if(validatePasswordStrength(newPass)<2)return showMessage("❌ New password is too weak");user.pass=hashPassword(newPass);localStorage.setItem("users",JSON.stringify(users));showMessage("✔️ Password changed successfully","success")}
function showWelcome(name){const container=document.getElementById("form-container");container.innerHTML=`
    <div class="welcome loading">Welcome back  ${name} </div>
    <div class="emoji">🎉</div>
    <p>You have successfully logged in.</p>
    <button onclick="logout()">Logout</button>
  `}
function logout(){showForm("login")}
window.addEventListener("DOMContentLoaded",()=>{showForm("register");setTimeout(()=>{const loading=document.getElementById("loading-screen");if(!loading)return;loading.classList.add("hide");loading.addEventListener("transitionend",()=>{loading.remove()},{once:!0})},1000)})