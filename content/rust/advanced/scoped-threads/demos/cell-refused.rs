use std::cell::Cell;
use std::thread;

fn main() {
    let sold = Cell::new(0);
    thread::scope(|s| {
        s.spawn(|| sold.set(sold.get() + 1));
        s.spawn(|| sold.set(sold.get() + 1));
    });
    println!("{}", sold.get());
}
