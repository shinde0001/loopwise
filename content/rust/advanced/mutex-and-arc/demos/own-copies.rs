use std::thread;

fn main() {
    let free = 10;
    let mut handles = Vec::new();
    for _machine in 1..=3 {
        handles.push(thread::spawn(move || {
            let mut mine = free;
            mine -= 1;
            mine
        }));
    }
    for handle in handles {
        println!("a machine sees {} free seats", handle.join().unwrap());
    }
    println!("main sees {} free seats", free);
}
