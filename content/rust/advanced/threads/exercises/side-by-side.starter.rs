use std::io;

fn sales_of(machine: u32) -> u32 {
    machine * machine * 10 + 5
}

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let machines: u32 = line.trim().parse().unwrap();
    let mut total = 0;
    for id in 1..=machines {
        let sold = sales_of(id);
        println!("Machine {}: {}", id, sold);
        total += sold;
    }
    println!("Total: {}", total);
}
