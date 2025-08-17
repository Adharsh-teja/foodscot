import axios from "axios";
import React, { createContext, useEffect, useState } from "react";

export const restaurantData = createContext();

function createContext(props) {
    const [data, setData] = useState([]);

    const getData = () => {
        axios
        .get('./data.json')
        .then((elem) => {
            setData(elem.data);
            console.log(elem.data);
        })
        .catch((err) => {
            console.error(err);
        })
    }

    useEffect(() => {
        getData();
    })

    return (
        <restaurantData.Provider value={[data, setData]}>
            {props.children}
        </restaurantData.Provider>
    )
}