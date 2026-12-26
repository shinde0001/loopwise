use std::thread;

fn main() {
    let seats = 40;
    let handle = thread::spawn(move || seats * 2);
    println!("thread: {}, main: {}", handle.join().unwrap(), seats);
}
