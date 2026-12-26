use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let plan: Arc<Mutex<Vec<Option<u32>>>> = Arc::new(Mutex::new(vec![None; 12]));
    let mut handles = Vec::new();
    for machine in 1..=4 {
        let plan = Arc::clone(&plan);
        handles.push(thread::spawn(move || {
            for _ in 0..3 {
                let mut seats = plan.lock().unwrap();
                let free = seats.iter().position(|seat| seat.is_none()).unwrap();
                seats[free] = Some(machine);
            }
        }));
    }
    for handle in handles {
        handle.join().unwrap();
    }
    let seats = plan.lock().unwrap();
    let taken = seats.iter().filter(|seat| seat.is_some()).count();
    println!("taken: {}", taken);
    for machine in 1..=4 {
        let mine = seats.iter().filter(|seat| **seat == Some(machine)).count();
        println!("machine {}: {} seats", machine, mine);
    }
}
