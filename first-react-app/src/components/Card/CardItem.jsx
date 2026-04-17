import {userState} from 'react';

import classes from "./CardItem.module.css";
import Card from "./card";

export default function CardItem(props) {
  //states
  const [buttonText, setButtonText]= userState('View More');
  const[ShowDetails, setShowDetails]=userState(false);

  function handleToggleDetails(){

    setButtonText(buttonText==='view more'?'view less':'view more');
    //it creates button to chnage in view less

    setShowDetails(!ShowDetails);
  }
  function handleToggleDetails() {}
  return (
    <Card>
      <div className={classes.header}>
        <img className={classes.avatar} src={props.avatarImg} alt="profile avatar" />

        <div className={classes.userinfo}>
          <h2 className={classes.name}>{props.name}</h2>
          <p className={classes.role}>{props.role}</p>
        </div>
      </div>
      {ShowDetails && (
        <div className={classes.details}>
        <div className={classes.detailsItem}>
          <span className={classes.Label}>email:</span>
          <span>{props.email}</span>
        </div>
      </div>
      <div className={classes.detailsItem}>
        <span className={classes.Label}>Location: </span>
        <span>{props.location}</span>
      </div>
      <div className={classes.detailsItem}>
        <span className={classes.Label}>Experience: </span>
        <span>{props.experience} </span>
      </div>
      </div>
      )}
      <button style={{backgroundColor:"lightcoral"}} className={classes.button}>View More</button>
      <button className={classes.button} onclick={handleToggleDetails}>
        {buttonText}
      </button>
    </Card>
  );
}
