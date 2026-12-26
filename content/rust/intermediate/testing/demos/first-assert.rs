fn fare(age: u32) -> u32 {
    if age < 16 { 250 } else { 450 }
}

fn main() {
    assert_eq!(fare(10), 250);
    assert_eq!(fare(16), 250);
    println!("All checks passed");
}
