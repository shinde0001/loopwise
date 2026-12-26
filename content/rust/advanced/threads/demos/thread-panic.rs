use std::thread;

fn main() {
    let jammed = thread::spawn(|| {
        let tickets: Vec<u32> = Vec::new();
        if tickets.is_empty() {
            panic!("paper jam");
        }
        tickets.len()
    });
    let fine = thread::spawn(|| 40);
    match jammed.join() {
        Ok(count) => println!("jammed machine: {} tickets", count),
        Err(_) => println!("the jammed machine failed"),
    }
    println!("the other machine sold {}", fine.join().unwrap());
}
