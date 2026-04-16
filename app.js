var app = angular.module("studentApp", []);

app.controller("StudentController", function ($scope) {

    const firebaseConfig = {
  apiKey: "AIzaSyDE_4unxNY_XaQHXi5H66way6wpxwHON3s",
  authDomain: "student-registration-app-c2ec9.firebaseapp.com",
  projectId: "student-registration-app-c2ec9",
  storageBucket: "student-registration-app-c2ec9.firebasestorage.app",
  messagingSenderId: "434361753977",
  appId: "1:434361753977:web:32969f0a402afbe89d8fa8",
  measurementId: "G-HCBLF9XNYS"
};
    firebase.initializeApp(firebaseConfig);

    var db = firebase.firestore();

    $scope.student = {};
    $scope.students = [];
    $scope.editMode = false;
    $scope.editId = null;

    // CREATE & UPDATE
    $scope.saveStudent = function () {

        if ($scope.editMode) {

            db.collection("students").doc($scope.editId).set($scope.student)
                .then(function () {
                    $scope.editMode = false;
                    $scope.editId = null;
                    $scope.student = {};
                });

        } else {

            db.collection("students").add($scope.student)
                .then(function () {
                    $scope.student = {};
                });
        }
    };

    // READ (Realtime)
    db.collection("students").onSnapshot(function (snapshot) {

        $scope.$apply(function () {
            $scope.students = [];

            snapshot.forEach(function (doc) {
                $scope.students.push({
                    id: doc.id,
                    data: doc.data()
                });
            });
        });

    });

    // EDIT
    $scope.editStudent = function (student) {
        $scope.student = angular.copy(student.data);
        $scope.editMode = true;
        $scope.editId = student.id;
    };

    // DELETE
    $scope.deleteStudent = function (id) {
        db.collection("students").doc(id).delete();
    };

});