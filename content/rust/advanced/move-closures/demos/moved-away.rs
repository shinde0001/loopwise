use std::thread;

fn main() {
    let bookings = vec![String::from("Ida"), String::from("Omar")];
    let handle = thread::spawn(move || bookings.len());
    println!("{}", handle.join().unwrap());
    println!("{}", bookings.len());
}
