fn main() {
    let port = "Old Mill";
    let minutes = match port {
        "North Pier" => 0,
        "Ash Bay" => 25,
        "Old Mill" => 40,
        _ => 99,
    };
    println!("{}: {} minutes from North Pier", port, minutes);
}
