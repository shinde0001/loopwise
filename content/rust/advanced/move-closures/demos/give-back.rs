use std::thread;

fn main() {
    let bookings = vec![String::from("Ida"), String::from("Omar")];
    let handle = thread::spawn(move || {
        let mut more = bookings;
        more.push(String::from("Kai"));
        more
    });
    let bookings = handle.join().unwrap();
    println!("{} bookings: {:?}", bookings.len(), bookings);
}
