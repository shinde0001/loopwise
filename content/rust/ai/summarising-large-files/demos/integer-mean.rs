fn main() {
    let tickets: u64 = 383_165;
    let bookings: u64 = 109_500;
    println!("{}", tickets / bookings);
    println!("{:.2}", tickets as f64 / bookings as f64);
}
