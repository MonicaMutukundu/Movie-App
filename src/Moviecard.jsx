import { Component } from "react";
class MovieCard extends Component{
  constructor(){
    super();
    this.state={
      title:"The Avengers",
      plot:"Supernatural power shown inn the movie",
      price:199,
      rating:8.9,
      stars:0,
      fav:false,
      cart:false,
    }

  }
  addStars=()=>{
    //console.log("this",this)
    this.setState((prevState)=>{
      return{
        stars:prevState.stars+0.5
      }


    })

  }
  reduceStars=()=>{
   // console.log("this",this)
    this.setState((prevState)=>{
      return{
        stars:prevState.stars-0.5
      }


    })

  }
  handleFav=()=>{
    this.setState({
      fav:!this.state.fav

    }
      
    )

  }
  handleCart=()=>{
    this.setState({
      cart:!this.state.cart

    }
      
    )

  }

    render(){
      const {title,plot,price,rating,stars,fav,cart}=this.state;
      return  (
        <div className="main">
          <div className="movie-card">
            <div className="left">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQluFl3GfQDXohBaH-xG3GuRi8T4MDIQPRpCqUGLiE5tXdXbUO0hRFwnshvzg07igEgGg7i&s=10" alt="Poster" />

            </div>
            <div className="right">
              <div className="title">{title}</div>
              <div className="plot">{plot}</div>
              <div className="price">{price}</div>

              <div className="footer">
                <div className="rating">{rating}</div>
                <div className="star-dis">
                  <img src="https://cdn-icons-png.flaticon.com/128/43/43625.png" alt="decrease" className="str-btn" onClick={this.reduceStars}/>
                  <img src="https://cdn-icons-png.flaticon.com/128/1828/1828884.png" alt="star" className="stars"  />
                  <img src="https://cdn-icons-png.flaticon.com/128/20/20183.png" alt="increase" className="str-btn" onClick={this.addStars}/>
                  <span>{stars}</span>
                </div>
                {fav?<button className="unfavourite-btn" onClick={this.handleFav}>UnFavourite</button>: <button className="favourite-btn" onClick={this.handleFav}>Favourite</button>}
               
               {cart?<button className="remove-cart-btn" onClick={this.handleCart}>Remove from cart</button>:<button className="cart-btn"onClick={this.handleCart}>Add to cart</button>}
                
               
              </div>

            </div>
          </div>
        </div>

      );
    }
}
export default MovieCard;