import CardList from "./components/card_list";

export default function HomePage(){
    return(
        <div>
            <h1 style={{textAlign: "center", marginTop: "20px"}}>
                Image Card Gallery
            </h1>
            <CardList />
        </div>
    );

}