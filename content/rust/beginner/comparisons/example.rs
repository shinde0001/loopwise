fn main() {
    let wind = 50;
    let limit = 50;
    let too_windy = wind >= limit;
    println!("Wind {} km/h, limit {} km/h", wind, limit);
    println!("Too windy: {}", too_windy);
    println!("Exactly at the limit: {}", wind == limit);
    println!("Calm: {}", wind < 20);
    let port = "Ash Bay";
    println!("Going to Ash Bay: {}", port == "Ash Bay");
}
