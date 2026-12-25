fn main() {
    let ferry = 3;
    let port = "Ash Bay";
    let free = 7;
    let fare = 4.5;
    println!("{:<6}{:<12}{:>5}", "Ferry", "Port", "Free");
    println!("{:<6}{:<12}{:>5}", ferry, port, free);
    println!("{:<6}{:<12}{:>5}", 12, "Stonehaven", 120);
    println!("Fare: {:.2}", fare);
    println!("Ticket code: {:04}", ferry);
    println!("{{ferry}} means {ferry}");
}
