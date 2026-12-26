use std::io;

fn sales_of(machine: u32) -> u32 {
    machine * machine * 10 + 5
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let machines: u32 = line.trim().parse().unwrap();
    let mut messages = Vec::new();
    for id in 1..=machines {
        messages.push((id, sales_of(id)));
    }
    messages.sort();
    for (id, sold) in messages {
        println!("Machine {}: {}", id, sold);
    }
}
