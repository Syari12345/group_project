$(document).ready(function (){

    var movies = [
        {
            name: "Alien Roumulus",
            year: "2024",
            genre: "Sci-Fi",
            rating: "9/10",
            image: "images/AlienRomulus-scaled.avif"
        },

        {
            name: "Jurasic Park",
            year: "1993",
            genre: "Action",
            rating: "10/10",
            image: "images/sub-buzz-817-1649105149-10.webp"
        },


        {
            name: "Guardians of the Galaxy",
            year: "2018",
            genre: "Super Hero",
            rating: "7/10",
            image: "images/IMG_5878-scaled.jpeg"
        },

        {
            name: "The Thing",
            year: "1982",
            genre: "Horror",
            rating: "9/10",
            image: "images/2298.webp"
        },

        {
            name: "Jaws",
            year: "2018",
            genre: "Thriller",
            rating: "7/10",
            image: "images/OIP.webp"
        },

        {
            name: "Scream",
            year: "2018",
            genre: "Horror",
            rating: "7/10",
            image: "images/OIP (1).webp"
        },

        {
            name: "Avenger",
            year: "2018",
            genre: "Super Hero",
            rating: "7/10",
            image: "images/IMG_1887-scaled.jpeg"
        },


        {
            name: "Avatar: The Way Of Water",
            year: "2018",
            genre: "Sci-Fi",
            rating: "8/10",
            image: "images/hDK1AUOoOITVdaAd6agkKf7g4L4.webp"
        },

             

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