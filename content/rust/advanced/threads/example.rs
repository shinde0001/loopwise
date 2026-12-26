use std::thread;

fn sales_of(machine: u32) -> u32 {
    machine * machine * 10 + 5
}

fn main() {
    let mut handles = Vec::new();
    for id in 1..=4 {
        let handle = thread::spawn(move || sales_of(id));
        handles.push(handle);
    }
    let mut total = 0;
    for handle in handles {
        total += handle.join().unwrap();
    }
    println!("Total: {}", total);
}
