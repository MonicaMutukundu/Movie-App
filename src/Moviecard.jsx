import { Component } from "react";
import MovieList from "./MovieList";
class MovieCard extends Component{
  
  
  

    render(){
      const {title,plot,poster,rating,price,star,fav,isInCart}=this.props.movies;
      return  (
        <div className="main">
          <div className="movie-card">
            <div className="left">
              <img src={poster} alt="Poster" />

            </div>
            <div className="right">
              <div className="title">{title}</div>
              <div className="plot">{plot}</div>
              <div className="price">{price}</div>

              <div className="footer">
                <div className="rating">{rating}</div>
                <div className="star-dis">
                  <img src="https://cdn-icons-png.flaticon.com/128/43/43625.png" alt="decrease" className="str-btn" onClick={()=>
                    {
                      this.props.reduceStar(this.props.movies)
                    }
                  }/>
                  <img src="https://cdn-icons-png.flaticon.com/128/1828/1828884.png" alt="star" className="stars"  />
                  <img src="https://cdn-icons-png.flaticon.com/128/20/20183.png" alt="increase" className="str-btn" onClick={()=>
                    {
                      this.props.addStar(this.props.movies)
                    }
                  }/>
                  <span>{star}</span>
                </div>
                {fav?<button className="unfavourite-btn" onClick={()=>{ this.props.toggleFav(this.props.movies)}}>UnFavourite</button>: <button className="favourite-btn" onClick={()=>{ this.props.toggleFav(this.props.movies)}}>Favourite</button>}
               
               {isInCart?<button className="remove-cart-btn" onClick={()=>{this.props.toggleCart(this.props.movies)}}>Remove from cart</button>:<button className="cart-btn"onClick={()=>{this.props.toggleCart(this.props.movies)}}>Add to cart</button>}
                
               
              </div>

            </div>
          </div>
        </div>

      );
    }
}
export default MovieCard;