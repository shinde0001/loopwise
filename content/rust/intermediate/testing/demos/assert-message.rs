fn seats_left(seats: u32, booked: u32) -> u32 {
    seats + booked
}

fn main() {
    let left = seats_left(120, 20);
    assert!(left <= 120, "a ferry of 120 seats cannot have {} free", left);
    println!("{} seats left", left);
}
