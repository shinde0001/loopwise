use std::thread;

fn sold_at(port: u32) -> u32 {
    port * 7 + 3
}

fn main() {
    let mut handles = Vec::new();
    for port in 1..=5 {
        handles.push(thread::spawn(move || sold_at(port)));
    }
    let mut total = 0;
    for handle in handles {
        let sold = handle.join().unwrap();
        println!("sold: {}", sold);
        total += sold;
    }
    println!("Total: {}", total);
}
