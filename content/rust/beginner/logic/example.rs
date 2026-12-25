fn main() {
    let wind = 24;
    let fog = true;
    let passengers = 35;
    let stay = wind >= 50 || fog;
    let sails = !stay && passengers > 0;
    println!("Stay in port: {}", stay);
    println!("Ferry sails: {}", sails);
    println!("Careful wind: {}", wind >= 30 && wind < 50);
}
