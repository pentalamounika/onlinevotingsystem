let participants = [];
    const translations = {
      en:{
        login: "Login",
    register: "Register",
    voterId: "Voter ID",
    password: "Password",
    confirmPassword: "Confirm Password",
    welcome: "Welcome to Voting System",
    participants: "Participants",
    people: "People",
    enterDetails: "Enter Your Details",
    aadhar: "Aadhar Number",
    phone: "Phone Number",
    proceed: "Proceed to Vote",
    backDashboard: "Back to Dashboard",
    addParticipant: "Add Participant",
    name: "Name",
    uploadSymbol: "Upload Symbol",
    submit: "Submit",
    selectCandidate: "Select a Candidate",
    vote: "Vote",
    thankYou: "Thank You for Voting!",
    alreadyAccount: "Already have an account?",
    dontHaveAccount: "Don't have an account?",
    loginHere: "Login here",
    registerHere: "Register here"
  },
  hi: {
    login: "लॉग इन करें",
    register: "पंजीकरण करें",
    voterId: "मतदाता आईडी",
    password: "पासवर्ड",
    confirmPassword: "पासवर्ड की पुष्टि करें",
    welcome: "मतदान प्रणाली में आपका स्वागत है",
    participants: "प्रतिभागी",
    people: "लोग",
    enterDetails: "अपना विवरण दर्ज करें",
    aadhar: "आधार नंबर",
    phone: "फोन नंबर",
    proceed: "वोट करने के लिए आगे बढ़ें",
    backDashboard: "डैशबोर्ड पर वापस जाएं",
    addParticipant: "प्रतिभागी जोड़ें",
    name: "नाम",
    uploadSymbol: "प्रतीक अपलोड करें",
    submit: "जमा करें",
    selectCandidate: "उम्मीदवार चुनें",
    vote: "मत दें",
    thankYou: "मतदान के लिए धन्यवाद!",
    alreadyAccount: "पहले से खाता है?",
    dontHaveAccount: "खाता नहीं है?",
    loginHere: "यहाँ लॉगिन करें",
    registerHere: "यहाँ पंजीकरण करें"
  },
  ta: {
    login: "உள்நுழை",
    register: "பதிவு செய்",
    voterId: "வாக்களிக்கிறார் ஐடி",
    password: "கடவுச்சொல்",
    confirmPassword: "கடவுச்சொல்லை உறுதி செய்",
    welcome: "வாக்களிப்பு அமைப்பிற்கு வரவேற்கிறோம்",
    participants: "பங்கேற்பாளர்கள்",
    people: "மக்கள்",
    enterDetails: "உங்கள் விபரங்களை உள்ளிடுங்கள்",
    aadhar: "ஆதார் எண்",
    phone: "தொலைபேசி எண்",
    proceed: "வாக்களிக்க தொடரவும்",
    backDashboard: "டாஷ்போர்டுக்கு திரும்பு",
    addParticipant: "பங்கேற்பாளரை சேர்க்கவும்",
    name: "பெயர்",
    uploadSymbol: "சின்னத்தை பதிவேற்று",
    submit: "சமர்ப்பிக்கவும்",
    selectCandidate: "வேட்பாளரை தேர்வுசெய்க",
    vote: "வாக்களிக்க",
    thankYou: "வாக்களித்ததற்காக நன்றி!",
    alreadyAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
    dontHaveAccount: "கணக்கு இல்லையா?",
    loginHere: "இங்கே உள்நுழைக",
    registerHere: "இங்கே பதிவு செய்யவும்"
  },
  te: {
    login: "లాగిన్",
    register: "రిజిస్టర్",
    voterId: "ఓటర్ ఐడి",
    password: "పాస్వర్డ్",
    confirmPassword: "పాస్వర్డ్ ధృవీకరించండి",
    welcome: "ఓటింగ్ వ్యవస్థకు స్వాగతం",
    participants: "పాల్గొనేవారు",
    people: "ప్రజలు",
    enterDetails: "మీ వివరాలను నమోదు చేయండి",
    aadhar: "ఆధార్ నంబర్",
    phone: "ఫోన్ నంబర్",
    proceed: "ఓటు వేయడానికి ముందుకు సాగండి",
    backDashboard: "డాష్‌బోర్డ్‌కి తిరిగి వెళ్లండి",
    addParticipant: "పాల్గొనేవారిని జోడించండి",
    name: "పేరు",
    uploadSymbol: "ప్రతీకను అప్‌లోడ్ చేయండి",
    submit: "సమర్పించండి",
    selectCandidate: "అభ్యర్థిని ఎంచుకోండి",
    vote: "ఓటు వేయండి",
    thankYou: "ఓటు వేసినందుకు ధన్యవాదాలు!",
    alreadyAccount: "ఇప్పటికే ఖాతా ఉందా?",
    dontHaveAccount: "ఖాతా లేనట్లయితే?",
    loginHere: "ఇక్కడ లాగిన్ చేయండి",
    registerHere: "ఇక్కడ రిజిస్టర్ చేయండి"
  }
};

function changeLanguage() {
  const lang = document.getElementById("language-select").value;
  const t = translations[lang];

  document.querySelector("#login-page h2").innerText = t.login;
  document.getElementById("login-voterId").placeholder = t.voterId;
  document.getElementById("login-password").placeholder = t.password;
  document.querySelector("#login-page button").innerText = t.login;
  document.querySelector("#login-page .link p").innerHTML = `${t.dontHaveAccount} <a href="#" onclick="showRegister()">${t.registerHere}</a>`;

  document.querySelector("#register-page h2").innerText = t.register;
  document.getElementById("register-voterId").placeholder = t.voterId;
  document.getElementById("register-password").placeholder = t.password;
  document.getElementById("register-confirm").placeholder = t.confirmPassword;
  document.querySelector("#register-page button").innerText = t.register;
  document.querySelector("#register-page .link p").innerHTML = `${t.alreadyAccount} <a href="#" onclick="showLogin()">${t.loginHere}</a>`;

  document.querySelector("#dashboard h2").innerText = t.welcome;
  document.querySelector("#dashboard button:nth-child(2)").innerText = t.participants;
  document.querySelector("#dashboard button:nth-child(3)").innerText = t.people;

  document.querySelector("#participants-page h2").innerText = t.addParticipant;
  document.getElementById("participant-name").placeholder = t.name;
  document.getElementById("participant-symbol").previousElementSibling.innerText = t.uploadSymbol;
  document.querySelector("#participants-page button:nth-child(4)").innerText = t.submit;
  document.querySelector("#participants-page button:nth-child(5)").innerText = t.backDashboard;

  document.querySelector("#people-page h2").innerText = t.enterDetails;
  document.getElementById("people-voterId").placeholder = t.voterId;
  document.getElementById("people-aadhar").placeholder = t.aadhar;
  document.getElementById("people-phone").placeholder = t.phone;
  document.querySelector("#people-page button:nth-child(5)").innerText = t.proceed;
  document.querySelector("#people-page button:nth-child(6)").innerText = t.backDashboard;

  document.querySelector("#vote-page h2").innerText = t.selectCandidate;
  document.querySelector("#vote-page button").innerText = t.vote;

  document.querySelector("#thankyou-page h2").innerText = t.thankYou;
  document.querySelector("#thankyou-page button").innerText = t.backDashboard;
}

    // Show Register Page
    function showRegister() {
      document.getElementById('login-page').style.display = 'none';
      document.getElementById('register-page').style.display = 'block';
    }
    // Show Login Page
    function showLogin() {
      document.getElementById('register-page').style.display = 'none';
      document.getElementById('login-page').style.display = 'block';
    }

    // Handle Login
    function login() {
      const id = document.getElementById("login-voterId").value;
      const pw = document.getElementById("login-password").value;
      const users = JSON.parse(localStorage.getItem("users") || '[]');
      const user = users.find(u => u.voterId === id && u.password === pw);
      if (user) {
        sessionStorage.setItem("currentUser", id);
        document.getElementById("login-page").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
      } else {
        alert("Invalid credentials");
      }
    }

    // Handle Registration
    function register() {
      const id = document.getElementById("register-voterId").value;
      const pw = document.getElementById("register-password").value;
      const confirm = document.getElementById("register-confirm").value;
      if (pw !== confirm) return alert("Passwords do not match");
      const users = JSON.parse(localStorage.getItem("users") || '[]');
      if (users.some(u => u.voterId === id)) return alert("User already exists");
      users.push({ voterId: id, password: pw });
      localStorage.setItem("users", JSON.stringify(users));
      alert("Registration successful");
      showLogin();
    }

    // Show Participants Page
    function showParticipantsPage() {
      hideAll();
      document.getElementById("participants-page").style.display = "block";
    }

    // Show People Page
    function showPeoplePage() {
      hideAll();
      document.getElementById("people-page").style.display = "block";
    }

    // Go back to Dashboard
    function backToDashboard() {
      hideAll();
      document.getElementById("dashboard").style.display = "block";
    }

    // Add Participant
    function addParticipant() {
      const name = document.getElementById("participant-name").value;
      const fileInput = document.getElementById("participant-symbol");
      const file = fileInput.files[0];
      if (!name || !file) return alert("Please fill in all fields");

      const reader = new FileReader();
      reader.onload = function(e) {
        participants.push({ name, symbol: e.target.result });
        alert("Participant added successfully");
        fileInput.value = "";
        document.getElementById("participant-name").value = "";
      };
      reader.readAsDataURL(file);
    }

    // Proceed to Vote Page
    function goToVotePage() {
      const voterId = document.getElementById("people-voterId").value;
      const aadhar = document.getElementById("people-aadhar").value;
      const phone = document.getElementById("people-phone").value;

      if (!voterId || !aadhar || !phone) {
        return alert("Please fill in all fields");
      }

      const votedUsers = JSON.parse(localStorage.getItem("votedUsers") || '[]');
      const alreadyVoted = votedUsers.some(u => u.voterId === voterId && u.aadhar === aadhar && u.phone === phone);

    if (alreadyVoted) {
      hideAll();
      document.getElementById("thankyou-page").style.display = "block";
    }   
    else {
      sessionStorage.setItem("currentVoter", JSON.stringify({ voterId, aadhar, phone }));
      hideAll();
      const list = document.getElementById("candidates-list");
      list.innerHTML = "";
      participants.forEach((p, index) => {
      const div = document.createElement("div");
      div.innerHTML = `<label><input type='radio' name='candidate' value='${index}'><img src='${p.symbol}' width='50'> ${p.name}</label>`;
      list.appendChild(div);
      });
     document.getElementById("vote-page").style.display = "block";
    }
}


    // Submit Vote
    function submitVote() {
  const selected = document.querySelector("input[name='candidate']:checked");
  if (!selected) return alert("Please select a candidate");

  const currentVoter = JSON.parse(sessionStorage.getItem("currentVoter"));
  const votedUsers = JSON.parse(localStorage.getItem("votedUsers") || '[]');
  votedUsers.push(currentVoter);
  localStorage.setItem("votedUsers", JSON.stringify(votedUsers));

  hideAll();
  document.getElementById("thankyou-page").style.display = "block";
}


    // Hide All Pages
    function hideAll() {
      ["login-page", "register-page", "dashboard", "participants-page", "people-page", "vote-page", "thankyou-page"]
        .forEach(id => document.getElementById(id).style.display = "none");
    }

    // Toggle password visibility
    function togglePasswordVisibility(id) {
      const passwordField = document.getElementById(id);
      if (passwordField.type === "password") {
        passwordField.type = "text";
      } else {
        passwordField.type = "password";
      }
    }