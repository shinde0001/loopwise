struct Trip {
    ferry: String,
    port: String,
}

fn first_to<'a>(trips: &'a [Trip], port: &str) -> Option<&'a Trip> {
    trips.iter().find(|t| t.port == port)
}

fn main() {
    let trips = vec![
        Trip { ferry: String::from("Heron"), port: String::from("Ash Bay") },
        Trip { ferry: String::from("Swan"), port: String::from("Old Mill") },
    ];
    let found;
    {
        let wanted = String::from("Old Mill");
        found = first_to(&trips, &wanted);
    }
    match found {
        Some(t) => println!("{} goes to {}", t.ferry, t.port),
        None => println!("No ferry"),
    }
}
