import React from "react";
import ImageCard from "../../../../components/ui/card";



export default function CardList() {
    return(
        <div style={containerStyle}>
            <ImageCard
            image="https://tse2.mm.bing.net/th/id/OIP.A7DcI3oQugN9NnPJP_FtrAHaEo?rs=1&pid=ImgDetMain&o=7&rm=3"
            title="Mountain View"
            description="A beatiful mountain landscape."
            />

            <ImageCard
            image="https://tse2.mm.bing.net/th/id/OIP.A7DcI3oQugN9NnPJP_FtrAHaEo?rs=1&pid=ImgDetMain&o=7&rm=3"
            title="Mountain View"
            description="A beatiful mountain landscape."
            />

            <ImageCard
            image="https://tse2.mm.bing.net/th/id/OIP.A7DcI3oQugN9NnPJP_FtrAHaEo?rs=1&pid=ImgDetMain&o=7&rm=3"
            title="Mountain View"
            description="A beatiful mountain landscape."
            />


            </div>
    );
}
const containerStyle = {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap",
    padding: "40px",
};