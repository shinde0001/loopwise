fn fare_of(port: &str) -> Option<u32> {
    match port {
        "Ash Bay" => Some(450),
        "Old Mill" => Some(600),
        _ => None,
    }
}

fn typed_fare(port: &str) -> Result<u32, String> {
    fare_of(port).ok_or(format!("no fare for {}", port))
}

fn main() {
    let timetable = vec!["Ash Bay", "Old Mill"];
    for port in &timetable {
        let fare = fare_of(port).expect("every port in the timetable has a fare");
        println!("{}: {} cents", port, fare);
    }
    match typed_fare("Atlantis") {
        Ok(f) => println!("{} cents", f),
        Err(why) => println!("Window: {}", why),
    }
}
