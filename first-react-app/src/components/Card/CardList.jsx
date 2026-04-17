import CardItem from "./CardItem";
import classes from "./CardList.module.css";

import avatarImg from "../..assets/Image/profile.png";
const cardData = [
  {
    id:'c1',
    name: "John Doe",
    email: "John31@gmail.com",
    role: "software designer",
    avatarImg: avatarImg,
  },

  {
    id:'c2',
    name: "Jane Smith",
    email: "Jane231@gmail.com",
    role: "project manager",
    avatarImg: avatarImg,
  },
  {
    id:'c3',
    name: "Preshna Thapa",
    email: "Preshna2021@gmail.com",
    role: "programmer",
    avatarImg: avatarImg,
  },
  {
    id:'c4',
    name: "Prerana Thapa",
    email: "Prerana231@gmail.com",
    role: "UI/UX designer",
    avatarImg: avatarImg,
  },
];
export default function CardList() {
  return (
    <div className={classes.listContainer}>
      {cardData.map(item)=>{
        return(
         <CardItem
         key={item.id}
          name={item.name}
          email={item.email}
          role={item.role}
          avatarImg={item.avatarImg}
         
         
         />
        );
      }}
      { /*d <CardItem
        name="John Doe"
        email="John31@gmail.com"
        role="software designer"
        avatarImg:avatarImg
      />
      <CardItem
        name="Jane Smith"
        email="Jane231@gmail.com"
        role="project manager"
      />
      <CardItem
        name="Preshna Thapa"
        email="Preshna2021@gmail.com"
        role="programmer"
      />
      <CardItem
        name="Prerana Thapa"
        email="Prerana231@gmail.com"
        role="UI/UX designer"
      />/*}
    </div>
  );
}
