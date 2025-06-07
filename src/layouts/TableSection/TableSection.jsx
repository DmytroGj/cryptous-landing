import React from 'react';
import TableStyles from "./TableSection.module.css";
import clsx from "clsx";
import {cryptoData} from "./cryptoData.js";

const TableSection = () => {

    function checkPersent(value) {
        const cleanValue = value.replace(/[% ]/g, "");
        return cleanValue > 0 ? TableStyles.positive: TableStyles.negative;
    }


    return (
        <div className={clsx('container', TableStyles.tableContainer)}>
            <h2 className={clsx(TableStyles.h2)}>Today's Cryptocurrency Prices</h2>
            <table className={clsx(TableStyles.table)}>
                <thead className={clsx(TableStyles.thead)}>
                    <tr>
                        <th>Name</th>
                        <th>price</th>
                        <th>24h %</th>
                        <th>7d %</th>
                        <th>market cap</th>
                        <th>volume(24h)</th>
                    </tr>
                </thead>
                <tbody className={clsx(TableStyles.tbody)}>
                    {cryptoData.map(item =>

                    <tr key={item.id}>
                        <td><img className={clsx(TableStyles.icon)} src={item.icon} alt=""/> {item.name}</td>
                        <td>{item.price}</td>
                        <td className={clsx(checkPersent(item.change24h))}>{item.change24h}</td>
                        <td className={clsx(checkPersent(item.change7d))}>{item.change7d}</td>
                        <td>{item.marketCap}</td>
                        <td>{item.volume24h}</td>
                    </tr>

                    )}
                </tbody>
            </table>
        </div>
    );
};

export default TableSection;