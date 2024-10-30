import React, { useState, useEffect } from 'react';
import { fetchShelfLife } from '../api/grocery-API-calls';
import './ShelfLifeDisplay.css';

const ShelfLifeDisplay = ({ productName }) => {
  const [shelfLifeData, setShelfLifeData] = useState(null);

  useEffect(() => {
    const getShelfLifeData = async () => {
      const data = await fetchShelfLife(productName);
      if (!data.error) {
        setShelfLifeData(data[0]); 
      }
    };
    getShelfLifeData();
  }, [productName]);

  const renderShelfLifeInfo = () => {
    if (!shelfLifeData) return "Loading...";

    const pantryTip = shelfLifeData.Pantry_tips ? (
      <p><strong>Pantry Tips:</strong> {shelfLifeData.Pantry_tips}</p>
    ) : null;

    const refrigerateInfo = shelfLifeData.DOP_Refrigerate_Min && shelfLifeData.DOP_Refrigerate_Max ? (
      <p>{shelfLifeData.DOP_Refrigerate_Min} - {shelfLifeData.DOP_Refrigerate_Max} {shelfLifeData.DOP_Refrigerate_Metric} if refrigerated from the date of purchase.</p>
    ) : null;

    const freezeInfo = shelfLifeData.DOP_Freeze_Min && shelfLifeData.DOP_Freeze_Max ? (
      <p>{shelfLifeData.DOP_Freeze_Min} - {shelfLifeData.DOP_Freeze_Max} {shelfLifeData.DOP_Freeze_Metric} if frozen from the date of purchase.</p>
    ) : null;

    return (
      <div>
        <h3>For freshness and quality, this item should be consumed within:</h3>
        {pantryTip}
        {refrigerateInfo}
        {freezeInfo}
      </div>
    );
  };

  return (
    <div className="shelf-life-tooltip">
      <button className="shelf-life-button">Shelf Life</button>
      <div className="shelf-life-content">
        {renderShelfLifeInfo()}
      </div>
    </div>
  );
};

export default ShelfLifeDisplay;
