$(document).ready(function (){

    var movies = [
        {
            name: "Alien Roumulus",
            year: "2024",
            genre: "Sci-Fi",
            rating: "9/10",
            image: "images/alien.jpg"
        },

        {
            name: "Jurasic Park",
            year: "1993",
            genre: "Action",
            rating: "10/10",
            image: "images/park.jpg"
        },


        {
            name: "Guardians of the Galaxy",
            year: "2018",
            genre: "Super Hero",
            rating: "7/10",
            image: "images/glx.jpg"
        },

        {
            name: "The Thing",
            year: "1982",
            genre: "Horror",
            rating: "9/10",
            image: "images/thing.jpg"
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