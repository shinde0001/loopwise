const SEATS: u32 = 120;

fn main() {
    let passengers = 87;
    let free_seats = SEATS - passengers;
    let takes_cars = true;
    println!("Free seats: {}", free_seats);
    println!("Takes cars: {}", takes_cars);
}
