fn fare_of(port: &str) -> Option<u32> {
    match port {
        "Ash Bay" => Some(450),
        _ => None,
    }
}

fn main() {
    let timetable = vec!["Ash Bay", "Stonehaven"];
    for port in &timetable {
        let fare = fare_of(port).expect("every port in the timetable has a fare");
        println!("{}: {}", port, fare);
    }
}
