const baseURL = "https://api.weatherapi.com/v1/current.json?key=0283591c43dc4f309e6101046261404%20"

export const getWeatherDataForCity = async (city) => {
    const response = await fetch (`${baseURL}&q=${city}&aqi=yes`)
    return await response.json();
};

export const getWeatherDataForLocation = async (lat, lon ) => {
    const response = await fetch (`${baseURL}&q=${lat}, ${lon}&aqi=yes`)
    return await response.json();
};