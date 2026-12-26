struct Ferry {
    seats: u32,
}

impl Ferry {
    fn new(seats: u32) -> Self {
        Self { seats }
    }
}

fn main() {
    let swan = Ferry::new(120);
    let gull = swan.new(40);
    println!("{} {}", swan.seats, gull.seats);
}
