$(document).ready(function (){

    var movies = [
        {
            name: "Alien Romulus",
            year: "2024",
            genre: "Sci-Fi",
            rating: "9/10",
            image: "images/AlienRomulus-scaled.avif"
        },

        {
            name: "Jurassic Park",
            year: "1985",
            genre: "Horror",
            rating: "8/10",
            image: "images/sub-buzz-817-1649105149-10.webp"
        },


        {
            name: "Guardians Of The Galaxy",
            year: "2019",
            genre: "Sci-Fi",
            rating: "7/10",
            image: "images/IMG_5878-scaled.jpeg"
        },

        {
            name: "The Thing",
            year: "1981",
            genre: "Hrror",
            rating: "9/10",
            image: "images/images/2298.webp"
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
