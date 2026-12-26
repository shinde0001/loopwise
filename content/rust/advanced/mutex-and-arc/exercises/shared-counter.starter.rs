use std::io;
use std::thread;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let machines: u32 = line.trim().parse().unwrap();
    let sold = 0;
    let mut handles = Vec::new();
    for _ in 0..machines {
        handles.push(thread::spawn(move || {
            let mut mine = sold;
            for _ in 0..25 {
                mine += 1;
            }
            mine
        }));
    }
    for handle in handles {
        handle.join().unwrap();
    }
    println!("Sold: {}", sold);
}
