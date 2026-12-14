
//ADD YOUR FIREBASE LINKS HERE
const firebaseConfig = {
      apiKey: "AIzaSyBUDyGhoRNU9gIj321dXUVYWokprT8my9w",
      authDomain: "kwitter-3ccd1.firebaseapp.com",
      projectId: "kwitter-3ccd1",
      storageBucket: "kwitter-3ccd1.appspot.com",
      messagingSenderId: "361721833316",
      appId: "1:361721833316:web:c76efc861495fc0f68bc71"
    };
    
    // Initialize Firebase
    const app = initializeApp(firebaseConfig);



    user_name=localstorage.getItem("user_name");

    document.getElementById("user_name").innerHTML="Welcome"+user_name+"!";
    
    function addRoom(){
      room_name=document.getElementById("room_name").value;

      firebase.database().ref("/").child(room_name).update({
            purpose:"adding room name"
      });
      localStorage.setItem("room_name",room_name);
      window.location="kwitter_page.html";
    }
function getData()
 {firebase.database().ref("/").on('value', function(snapshot) {document.getElementById("output").innerHTML = "";snapshot.forEach(function(childSnapshot) {childKey  = childSnapshot.key;
       Room_names = childKey;
      //Start code
      console.log("roomname-"+Room_names);
      row="<div class='room_name' id="+Room_names+"onclick='redirectToRoomName(this.id)'>#"+Room_names+"</div><hr>";
      document.getElementById("output").innerHTML+=row;
      //End code
      });});}
getData();

function redirectToRoomName(name){
console.log(name);
localStorage.setItem("room_name",name);
window.location="kwitter_page.html";
}

function logout(){
      localStorage.removeItem("user_name");
      localStorage.removeItem("room_name");
      window.location="index.html";
}