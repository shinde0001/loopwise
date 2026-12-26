fn total(tickets: &[u32]) -> u32 {
    tickets.iter().sum()
}

fn total(crates: &[u32]) -> u32 {
    let weight: u32 = crates.iter().sum();
    weight + 100
}

fn main() {
    println!("{}", total(&[450, 250]));
}
