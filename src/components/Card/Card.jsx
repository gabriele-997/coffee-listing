import classes from './Card.module.css'
import Star_fill from '../../assets/Star_fill.svg'
import Star from '../../assets/Star.svg'

export default function Card({coffee}){
    return (
        <div className={classes["card-item"]}>
            <div className={classes["card-img"]}>
                {coffee.popular && <div className={classes["card-badge"]}>Popular</div>}
                <img src={coffee.image} alt={coffee.name}/>
            </div>
            <div className={classes["card-title"]}><h2>{coffee.name}</h2> <span className={classes["card-price"]}>{coffee.price}</span></div>
        
            <div className={classes["card-rating"]}>
                {coffee.rating ? ( <p><img src={Star_fill} alt=""/>{coffee.rating} <span className={classes["card-votes"]}>({coffee.votes} votes)</span></p> ) : (
                    <p><img src={Star} alt="" /> <span className={classes["card-votes"]}>No ratings</span></p>
                )}
               
                {!coffee.available && <p className={classes["sold-out"]}>Sold out</p> }
            </div>
        </div>
    )
}