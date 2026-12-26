fn sales_of(machine: u32) -> u32 {
    // Imagine that this takes four seconds: it reads a long file.
    machine * machine * 10 + 5
}

fn main() {
    let mut total = 0;
    for id in 1..=5 {
        total += sales_of(id);
    }
    println!("Total: {}", total);
}
