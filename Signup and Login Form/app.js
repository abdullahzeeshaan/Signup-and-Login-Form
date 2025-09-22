// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
  import { getFirestore, collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCXYgkv5pjEF8pLAZNDLZ0DzgiG0I_OqB0",
    authDomain: "sign-up-and-login-form-5f1e3.firebaseapp.com",
    projectId: "sign-up-and-login-form-5f1e3",
    storageBucket: "sign-up-and-login-form-5f1e3.firebasestorage.app",
    messagingSenderId: "53259252302",
    appId: "1:53259252302:web:27669c2844cdad6674091f"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  console.log(app);

  const db = getFirestore(app);
  console.log(db);

  const addUser = async () => {
    try {

        let name = document.getElementById("username").value;
        let email = document.getElementById("signupEmail").value;
        let pass = document.getElementById("signupPassword").value;
        let number = document.getElementById("number").value;

        const userObj = {
            username: username,
            email: email,
            password: password,
            number: number
        };
        console.log(userObj);

        const addUserDoc = await addDoc(collection(db, "users"), userObj)
        console.log(addUserDoc);

        alert("Sign up successfully!");
        document.getElementById("signupForm").reset();

    } catch (error) {
        console.log(error)
        alert("Error in sign up, please try again.");
    }
  }

  let addBtn = document.getElementById("addBtn");
  addBtn.addEventListener("click", addUser);

  const getUsers = async () => {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
      const usersData = await getDocs(collection(db, "users"))
      let userFound = false;

      usersData.forEach(doc => {
      console.log("doc", doc.data()); 
      if (usersData.email === email && usersData.password === password) {
        userFound = true; 
      }    
    });

    if (userFound) {
      alert("Login successfully!");
      document.getElementById("loginForm").reset();
    } else {
      alert("Invalid user!");
    }
    } catch (error) {
        console.log(error);
    }
    
  }

let getBtn = document.getElementById("getBtn");
getBtn.addEventListener("click", getUsers);

document.getElementById("signupForm").addEventListener("submit", (e) => {
  e.preventDefault();
  addUser();
});

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  loginUser();
});
