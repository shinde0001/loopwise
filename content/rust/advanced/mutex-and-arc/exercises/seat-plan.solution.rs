use std::io;
use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let seats: usize = read_line().parse().unwrap();
    let machines: usize = read_line().parse().unwrap();
    let plan = Arc::new(Mutex::new(vec![false; seats]));
    let mut handles = Vec::new();
    for _ in 0..machines {
        let plan = Arc::clone(&plan);
        handles.push(thread::spawn(move || {
            let mut refused = 0;
            for _ in 0..4 {
                let mut plan = plan.lock().unwrap();
                match plan.iter().position(|taken| !taken) {
                    Some(free) => plan[free] = true,
                    None => refused += 1,
                }
            }
            refused
        }));
    }
    let mut refused = 0;
    for handle in handles {
        refused += handle.join().unwrap();
    }
    let plan = plan.lock().unwrap();
    let sold = plan.iter().filter(|taken| **taken).count();
    println!("Sold: {}", sold);
    println!("Refused: {}", refused);
    println!("Free: {}", seats - sold);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
