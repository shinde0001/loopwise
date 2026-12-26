use std::thread;

fn main() {
    let jammed = thread::spawn(|| {
        let tickets: Vec<u32> = Vec::new();
        if tickets.is_empty() {
            panic!("paper jam");
        }
        tickets.len()
    });
    let count = jammed.join().unwrap();
    println!("{} tickets", count);
}
