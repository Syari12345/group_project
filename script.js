$(document).ready(function (){

    var movies = [
        {
            name: "Interstellar",
            year: "2014",
            genre: "Sci-Fi",
            rating: "9/10",
            image: "images/interstellar.jpg"
        },

        {
            name: "The Batman",
            year: "2022",
            genre: "Action",
            rating: "8/10",
            image: "images/batman.jpg"
        },


        {
            name: "Inception",
            year: "2010",
            genre: "Thriller",
            rating: "7/10",
            image: "images/inception.jpg"
        },

        {
            name: "Avengers Endgame",
            year: "2019",
            genre: "Superhero",
            rating: "9/10",
            image: "images/endgame.jpg"
        }
    ];
 function displayMovies(list) {

    $("#movieContainer").html("");

    for (var i = 0; i < list.length; i++) {

        var movie = list[i];
          var card = `


        <div class="col-md-3 mb-4">

              <div class="card bg-black text-light">
                <img src="${movie.image}" class="card-img-top">
 
                <div class="card-body">
                    <h5 class="text-danger">
                         ${movie.name}
                    </h5>
              <p>
                        ${movie.genre}
                 </p>
  

                     <p>

                        ${movie.year}
                    </p>


                    <p>
                         ${movie.rating}

                </p>

             </div>

            </div>
         </div>

        `;

        $("#movieContainer").append(card);

    }

}

    if ($("#movieContainer").length) {
        displayMovies(movies);
    }

    $("#searchBtn").click(function () {
     var text = $("#searchInput") .val() .toLowerCase();

     var filtered = movies.filter(function(movie) {
         return movie.name .toLowerCase() .includes(text); });

         displayMovies(filtered); });


    $("#signupBtn").click(function(){
        var a = $("#username").val();
        var b =  $("#email").val();
        var c = $("#password").val();

        if (a === "" || b === "" || c === "") {
            $("#message").text("Please fill all the boxes");
            return;
        }

        $("#message").text("Account created successfully!");

        $("#username").val("");
        $("#email").val("");
        $("#password").val("");
    });

});