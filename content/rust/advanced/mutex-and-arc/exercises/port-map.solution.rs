use std::collections::BTreeMap;
use std::io;
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let count: usize = read_line().parse().unwrap();
    let totals: Arc<Mutex<BTreeMap<String, u32>>> = Arc::new(Mutex::new(BTreeMap::new()));
    let mut handles = Vec::new();
    for _ in 0..count {
        let line = read_line();
        let totals = Arc::clone(&totals);
        handles.push(thread::spawn(move || {
            let (port, amount) = line.split_once(',').unwrap();
            let amount: u32 = amount.parse().unwrap();
            *totals.lock().unwrap().entry(String::from(port)).or_insert(0) += amount;
        }));
    }
    for handle in handles {
        handle.join().unwrap();
    }
    let totals = totals.lock().unwrap();
    let mut sum = 0;
    for (port, total) in totals.iter() {
        println!("{}: {}", port, total);
        sum += total;
    }
    println!("Total: {}", sum);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
