use std::thread;

fn main() {
    let bookings = vec![String::from("Ida"), String::from("Omar")];
    let look = &bookings;
    let handle = thread::spawn(move || look.len());
    println!("{}", handle.join().unwrap());
}
