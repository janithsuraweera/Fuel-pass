const translations = {
    en: {
        login: "LOGIN",
        register: "REGISTRATION",
        dontHaveAccount: "Don't have an account?",
        regHere: "Register Here",
        alreadyAccount: "Already have an account?",
        loginHere: "Login Here",
        personalDetails: "Personal Details",
        vehicleDetails: "Vehicle Details",
        nicLabel: "NIC Number",
        mobileLabel: "Mobile Number",
        otpLabel: "OTP",
        firstName: "First Name",
        lastName: "Last Name",
        addressLabel: "Address",
        sendOtp: "Send OTP",
        verify: "Verify",
        next: "Next"
    },
    si: {
        login: "ඇතුල් වන්න",
        register: "ලියාපදිංචිය",
        dontHaveAccount: "ගිණුමක් නොමැතිද?",
        regHere: "මෙහි ලියාපදිංචි වන්න",
        alreadyAccount: "දැනටමත් ගිණුමක් තිබේද?",
        loginHere: "මෙතනින් ඇතුල් වෙන්න",
        personalDetails: "පෞද්ගලික තොරතුරු",
        vehicleDetails: "රථය පිළිබඳ තොරතුරු",
        nicLabel: "ජාතික හැඳුනුම්පත් අංකය",
        mobileLabel: "ජංගම දුරකථන අංකය",
        otpLabel: "OTP",
        firstName: "මුල් නම",
        lastName: "වාසගම",
        addressLabel: "ලිපිනය",
        sendOtp: "OTP අංකය එවන්න",
        verify: "තහවුරු කරන්න",
        next: "මීළඟ"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const mobileInput = document.getElementById('mobile');
    const sendOtpBtn = document.getElementById('sendOtpBtn');

    if (mobileInput) {
        mobileInput.addEventListener('input', (event) => {
            const inputVal = event.target.value;
            const isValid = /^[0-9]{10}$/.test(inputVal);
            if (isValid) {
                sendOtpBtn.classList.add('enabled');
                sendOtpBtn.removeAttribute('disabled');
            } else {
                sendOtpBtn.classList.remove('enabled');
                sendOtpBtn.setAttribute('disabled', 'true');
            }
        });
    }

    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const isSinhala = btn.textContent.trim() === 'සිංහල';
            switchLanguage(isSinhala ? 'si' : 'en');
        });
    });

    function switchLanguage(lang) {
        const t = translations[lang];
        
        // Element existence checks
        const title = document.querySelector('.login-title');
        if (title) title.textContent = lang === 'si' ? (title.id === 'regTitle' ? t.register : t.login) : (title.id === 'regTitle' ? 'REGISTRATION' : 'LOGIN');

        const regText = document.querySelector('.register-text');
        if (regText) {
            if (regText.id === 'hasAccountText') {
                regText.innerHTML = `${t.alreadyAccount} <a href="index.html" class="register-link">${t.loginHere}</a>`;
            } else {
                regText.innerHTML = `${t.dontHaveAccount} <a href="registration.html" class="register-link">${t.regHere}</a>`;
            }
        }

        const tabs = document.querySelectorAll('.tab-item');
        if (tabs.length > 0) {
            tabs[0].textContent = t.personalDetails;
            tabs[1].textContent = t.vehicleDetails;
        }

        const labels = document.querySelectorAll('.input-group label');
        labels.forEach(lbl => {
            const text = lbl.textContent.toLowerCase();
            // Simplified check for language agnostic mapping
            if (text.includes('nic') || text.includes('ජාතික')) lbl.innerHTML = `${t.nicLabel}<span class="required">*</span>`;
            if (text.includes('mobile') || text.includes('ජංගම')) lbl.innerHTML = `${t.mobileLabel}<span class="required">*</span>`;
            if (text.includes('otp')) lbl.innerHTML = `${t.otpLabel}<span class="required">*</span>`;
            if (text.includes('first') || text.includes('මුල්')) lbl.innerHTML = `${t.firstName}<span class="required">*</span>`;
            if (text.includes('last') || text.includes('වාසගම')) lbl.textContent = t.lastName + ':';
            if (text.includes('address') || text.includes('ලිපිනය')) lbl.innerHTML = `${t.addressLabel}<span class="required">*</span>`;
        });

        const btns = document.querySelectorAll('.form-inline-btn, .next-btn, .otp-btn');
        btns.forEach(b => {
            if (b.id === 'sendOtpBtn') b.textContent = t.sendOtp;
            if (b.id === 'verifyBtn') b.textContent = t.verify;
            if (b.id === 'nextBtn') b.textContent = t.next;
            if (b.classList.contains('otp-btn')) b.textContent = t.sendOtp;
        });

        localStorage.setItem('fuel-pass-lang', lang);
    }

    // Check for saved language
    const savedLang = localStorage.getItem('fuel-pass-lang');
    if (savedLang) {
        langBtns.forEach(btn => {
            const isMatch = (savedLang === 'si' && btn.textContent.trim() === 'සිංහල') || 
                            (savedLang === 'en' && btn.textContent.trim() === 'English');
            if (isMatch) {
                langBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                switchLanguage(savedLang);
            }
        });
    }
});
