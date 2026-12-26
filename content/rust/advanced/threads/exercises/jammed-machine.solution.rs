use std::io;
use std::thread;

fn sales_of(machine: u32) -> Result<u32, String> {
    if machine % 3 == 0 {
        Err(format!("machine {} is jammed", machine))
    } else {
        Ok(machine * 100)
    }
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let machines: u32 = line.trim().parse().unwrap();
    let mut handles = Vec::new();
    for id in 1..=machines {
        handles.push(thread::spawn(move || sales_of(id)));
    }
    let mut total = 0;
    let mut jammed = 0;
    for (index, handle) in handles.into_iter().enumerate() {
        match handle.join().unwrap() {
            Ok(sold) => {
                println!("Machine {}: {}", index + 1, sold);
                total += sold;
            }
            Err(_) => {
                println!("Machine {}: jammed", index + 1);
                jammed += 1;
            }
        }
    }
    println!("Total: {} ({} jammed)", total, jammed);
}
