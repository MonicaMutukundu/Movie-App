
import MovieList from "./MovieList.jsx";
import Navbar from "./Navbar.jsx";
import { Component } from "react";
import {movies} from "./MoviesData.jsx"
class App extends Component{

  constructor(){
    super();
    this.state={
          movies:movies
    }

  }
  handleIncStar=(movie)=>{
    const {movies}=this.state;

    const movieIndex=movies.indexOf(movie);
    if(movies[movieIndex]>=5){
        return;
    }
    movies[movieIndex].star +=0.5;
    this.setState({
        movies:movies
    })

  }
  handleDecStar=(movie)=>{
    const {movies}=this.state;

    const movieIndex=movies.indexOf(movie);
    if(movies[movieIndex]>=5){
        return;
    }
    movies[movieIndex].star -=0.5;
    this.setState({
        movies:movies,
        cartCount:0,
    })

  }
  handleToggleFav=(movie)=>{
    const {movies}=this.state;
    const mid=movies.indexOf(movie);
    movies[mid].fav=!movies[mid].fav;
    this.setState({
      movies:movies
    })
  }
  handleToggleCart=(movie)=>{
    let {movies,cartCount}=this.state;
    const mid=movies.indexOf(movie);
    movies[mid].isInCart=!movies[mid].isInCart;
    if(movies[mid].isInCart){
      cartCount =cartCount+1;

    }
    else{
       cartCount=cartCount-1;

    }
    this.setState({
      movies:movies,
      cartCount:cartCount
    })
  }


  render(){
    const {movies,cartCount}=this.state;
    return(
       <>
    
    <Navbar cartCount={cartCount}/>
   
   <MovieList movies={movies}
              addStars={this.handleIncStar}
              decStars={this.handleDecStar}
              toggleFav={this.handleToggleFav}
              toggleCart={this.handleToggleCart}/>
   </>

    )
  }
}


// function App() {
  

//   return (
   
//   )
// }

export default App;
