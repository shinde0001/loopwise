fn main() {
    let seats = free_seats(120, 85);
    println!("Free seats: {}", seats);
    println!("After 10 more: {}", free_seats(120, 95));
}

fn free_seats(size: u32, sold: u32) -> u32 {
    size - sold
}
