use std::thread;

fn main() {
    let bookings = vec![String::from("Ida"), String::from("Omar")];
    let mine = bookings.clone();
    let handle = thread::spawn(move || mine.len());
    println!("thread saw {}, main still has {}", handle.join().unwrap(), bookings.len());
}
