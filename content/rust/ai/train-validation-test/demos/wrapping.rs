fn main() {
    let seed: u32 = 4_000_000_000;
    println!("wrapping: {}", seed.wrapping_mul(3));
    println!("checked:  {:?}", seed.checked_mul(3));
    println!("small:    {:?}", 1000_u32.checked_mul(3));
}
