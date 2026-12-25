fn main() {
    let total = add(300, 450);
    println!("Total: {} cents", total);
}

fn add(a: u32, b: u32) -> u32 {
    a + b
}
