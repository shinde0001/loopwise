enum Weather {
    Calm,
    Windy,
    Storm,
}

fn advice(w: &Weather) -> &str {
    match w {
        Weather::Calm => "all ferries sail",
        Weather::Windy => "small ferries stay",
        Weather::Storm => "nobody sails",
    }
}

fn main() {
    let today = Weather::Windy;
    println!("{}", advice(&today));
    println!("{}", advice(&Weather::Calm));
    println!("{}", advice(&Weather::Storm));
}
